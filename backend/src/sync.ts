import { Request, Response } from "express";

import { app_db, splan_db } from "./services/db.js";

export async function syncAppointments(): Promise<void> {
  console.log("Syncing appointments...");
  // Clear the Tables
  await app_db.query(`
  DO $$
  BEGIN
      EXECUTE 'truncate table appointments cascade';
      EXECUTE 'truncate table courses cascade';
  END $$;
  `);

  // Hole die Daten aus der SPLAN-DB
  const res = await splan_db.query(`
SELECT DISTINCT a.start_date,
                to_timestamp((a.start_time * 60))                         AS start_time,
                a.end_date,
                to_timestamp((a.end_time * 60))                           AS end_time,
                array_agg(DISTINCT CASE
                                       WHEN p.title IS NOT NULL THEN
                                           concat(p.title, ' ', p.name)
                                       ELSE concat(p.name, ' ', p.first_name)
                    END)                                                  AS lecture,
                array_agg(DISTINCT ol.name)                               AS name,
                ph.short_name,
                array_agg(DISTINCT a.extended_info)                       AS extended_info,
                CASE
                    WHEN r.short_name LIKE 'HS%' THEN r.short_name
                    ELSE concat(b.short_name, ' ', r.short_name)
                    END                                                   AS room,
                array_agg(DISTINCT CAST(pg.teaching_semester AS VARCHAR)) AS teaching_semester,
                pu.default_location_id,
                a.repeats,
                string_agg(DISTINCT a.exceptions, '; ')                   AS exceptions,
                array_agg(DISTINCT a.id)                                  AS appointment_id,
                array_agg(DISTINCT a.version)                             AS appointment_version,
                array_agg(DISTINCT ph.id)                                 AS physical_happening_id,
                array_agg(DISTINCT ph.version)                            AS physical_happening_version
FROM splan.appointment a
         JOIN splan.room r ON r.id = a.room_id
         JOIN splan.building b ON r.building_id = b.id
         JOIN splan.physical_happening ph ON ph.id = a.physical_happening_id
         JOIN splan.physical_happening_belongs_to_planning_group_and_org_lecture phpgo
              ON phpgo.physical_happening_id = ph.id
         JOIN splan.org_lecture ol ON phpgo.org_lecture_id = ol.id
         JOIN splan.planning_group pg ON phpgo.planning_group_id = pg.id
         JOIN splan.planning_unit pu ON pu.id = ph.planning_unit_id
         JOIN splan.share_of_lecture sl ON sl.physical_happening_id = ph.id AND sl.responsible = true
         JOIN splan.person p ON sl.person_id = p.id
WHERE pu.end_of_lecture_date >= CURRENT_DATE 
  AND a.start_date >= pu.begin_of_lecture_date
  AND a.start_date <= pu.end_of_lecture_date
GROUP BY a.start_date, a.start_time, a.end_date, a.end_time,
         a.repeats, ph.short_name,
         pu.default_location_id, b.short_name, r.short_name;
  `);

  // Iteriere über die Ergebnisse und schreibe sie in die SWT-DB
  for (const row of res.rows) {
    let { start_time, end_time, repeats, exceptions } = row;

    start_time = new Date(row.start_date.getTime() + start_time.getTime());
    end_time = new Date(row.end_date.getTime() + end_time.getTime());

    const insertCourseResult = await app_db.query(
      `
INSERT INTO courses (short_name, name, lecturer, teaching_semester, room, location_id, extended_info,
                     appointment_id, appointment_version, physical_happening_id, physical_happening_version)
VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
RETURNING id;
    `,
      [
        row.short_name,
        row.name,
        row.lecture,
        row.teaching_semester,
        row.room,
        row.default_location_id,
        row.extended_info,
        row.appointment_id,
        row.appointment_version,
        row.physical_happening_id,
        row.physical_happening_version,
      ],
    );

    if (insertCourseResult.rowCount === 0) {
      throw new Error(`Error inserting course ${row.short_name} - ${row.name} into courses table.`);
    }
    const courseId = insertCourseResult.rows[0].id;

    const auslassungenSet = exceptions ? new Set(exceptions.split(";").map(Number)) : new Set();

    for (let i = 0; i <= repeats; i++) {
      if (!auslassungenSet.has(i)) {
        await app_db.query(
          `
INSERT INTO appointments (start_time, end_time, course_id)
  VALUES ($1, $2, $3);
            `,
          [start_time, end_time, courseId],
        );
      }
      // Erhöhe das Startdatum um 7 Tage
      start_time.setDate(start_time.getDate() + 7);
      end_time.setDate(end_time.getDate() + 7);
    }
  }
  console.log("Appointments synced.");
}

export default async function syncAppointmentsRoute(_req: Request, res: Response) {
  try {
    await syncLocations();
    await syncAppointments();
    res.json({ message: "Daten erfolgreich geladen." });
  } catch (err: unknown) {
    if (err instanceof Error) {
      console.error("Error executing query", err.message);
    } else {
      console.error("Error executing query", err);
    }
    res.status(500).json({ message: "Server error", error: err });
  }
}

export async function syncLocations(): Promise<void> {
  console.log("Syncing locations...");

  // Clear the Tables
  await app_db.query(`
  DO $$
  BEGIN
      EXECUTE 'truncate table locations cascade';
  END $$;
  `);

  // Hole die Daten aus der SPLAN-DB
  const res = await splan_db.query("SELECT id,version, name, parent_location_id, archived FROM splan.location;");

  // Iteriere über die Ergebnisse und schreibe sie in die SWT-DB
  for (const row of res.rows) {
    await app_db.query(
      `
    INSERT INTO locations (id, version, name, parent_location_id, archived)
    VALUES ($1, $2, $3, $4, $5);
    `,
      [row.id, row.version, row.name, row.parent_location_id, row.archived],
    );
  }
  console.log("Locations synced.");
}

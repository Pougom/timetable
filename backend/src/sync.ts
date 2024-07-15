import { Request, Response } from "express";

import { app_db, splan_db } from "./services/db.js";

export async function syncAppointments(): Promise<void> {
  console.log("Syncing appointments...");

  // Hole die Daten aus der SPLAN-DB
  const res = await splan_db.query(`
SELECT DISTINCT a.start_date,
                to_timestamp((a.start_time * 60))                        AS start_time,
                a.end_date,
                to_timestamp((a.end_time * 60))                          AS end_time,
                a.extended_info,
    /*
     Intervall Art:
        0 ≈ Täglich
        1 = Wöchentlich
        2 = 14-tägig
        3 ka
        4 ka
        5 ka
     */
                a.repeat_unit,
                -- Wie oft wird wiederholt
                a.repeats,
                -- Welche wochen werden ausgelassen
                a.exceptions,
                a.id                                                     AS appointment_id,
                a.version                                                AS appointment_version,
    /* Alte Query benutzt splan.org_lecture.name für den Namen
    array_agg(DISTINCT ol.name)              AS name,
      */
                ph.name,
                ph.short_name,
                b.location_id,
                pu.default_location_id,
                array_agg(DISTINCT CASE
                                       WHEN p.title IS NOT NULL THEN
                                           concat(p.title, ' ', p.name)
                                       ELSE concat(p.name, ' ', p.first_name)
                    END)                                                 AS lecture,
                CASE
                    WHEN r.short_name LIKE 'HS%' OR r.short_name LIKE 'Mensa' THEN r.short_name
                    ELSE CONCAT(b.short_name, ' ', r.short_name)
                    END                                                  AS room,
                CASE
                    --- booking_type siehe unten
                    WHEN ph.booking_type = 4
                        THEN
                        array_agg(DISTINCT pg.teaching_semester)
                    ELSE array_agg(DISTINCT ol.examination_semester) END AS teaching_semester,
    /*
     "0" = Feiertage,
     "1" = Info Veranstaltungen(unklar),
     "2" = Veranstaltungen,
     "3" = Einführungswochen/Orientierungswochen,
     "4" = Prüfungen,
     "5" und "6" unklar
     */
                ph.booking_type,
    /*
     "3,4,6" = Prof. Prüfungsberechtigt
     */
                --  p.status,
                ph.id                                                    AS physical_happening_id,
                ph.version                                               AS physical_happening_version
FROM splan.appointment a
         JOIN splan.physical_happening ph ON a.physical_happening_id = ph.id
         JOIN splan.share_of_lecture sol ON sol.physical_happening_id = ph.id
         JOIN splan.planning_unit pu ON ph.planning_unit_id = pu.id --- FOR default_location_id
         LEFT JOIN splan.room r ON a.room_id = r.id
         JOIN splan.building b ON r.building_id = b.id
         JOIN splan.person p ON sol.person_id = p.id
         JOIN splan.physical_happening_belongs_to_planning_group_and_org_lecture ph_pg_og
              ON ph.id = ph_pg_og.physical_happening_id
         JOIN splan.org_lecture ol ON ph_pg_og.org_lecture_id = ol.id
         JOIN splan.planning_group pg ON ph_pg_og.planning_group_id = pg.id
WHERE
  -- Used to hide test semester or test appointments
    ph.visible_on_web AND pu.visible_on_web
GROUP BY a.id, ph.id, r.id, b.id, pu.id
ORDER BY a.start_date, start_time;
  `);

  const splanAppointments = res.rows;

  // Iteriere über die Ergebnisse und schreibe sie in die SWT-DB
  for (const row of splanAppointments) {
    let { start_time, end_time, repeats, exceptions } = row;

    // repeat_unit beachten
    const repeat_interval = row.repeat_unit === 2 ? 14 : 7;
    start_time = new Date(row.start_date.getTime() + start_time.getTime());
    end_time = new Date(row.end_date.getTime() + end_time.getTime());

    const existingCourseResult = await app_db.query(
      `
SELECT id FROM courses WHERE appointment_id = $1 AND physical_happening_id = $2;
      `,
      [row.appointment_id, row.physical_happening_id],
    );

    let courseId;
    if (existingCourseResult.rowCount && existingCourseResult.rowCount > 0) {
      courseId = existingCourseResult.rows[0].id;
      await app_db.query(
        `
UPDATE courses SET short_name = $1, name = $2, lecturer = $3, teaching_semester = $4, room = $5, location_id = $6, extended_info = $7, appointment_version = $8, physical_happening_version = $9
WHERE id = $10;
        `,
        [
          row.short_name,
          row.name,
          row.lecture,
          row.teaching_semester,
          row.room,
          row.default_location_id,
          row.extended_info,
          row.appointment_version,
          row.physical_happening_version,
          courseId,
        ],
      );
      await app_db.query(`DELETE FROM appointments WHERE course_id = $1;`, [courseId]);
    } else {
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
      courseId = insertCourseResult.rows[0].id;
    }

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
      start_time.setDate(start_time.getDate() + repeat_interval);
      end_time.setDate(end_time.getDate() + repeat_interval);
    }
  }

  // Entferne veraltete Kurse und Termine
  const currentAppointmentsIds = splanAppointments.map((row) => row.appointment_id);
  const currentPhysicalHappeningIds = splanAppointments.map((row) => row.physical_happening_id);

  await app_db.query(`
DELETE FROM appointments
WHERE course_id IN (SELECT id FROM courses WHERE appointment_id NOT IN (${currentAppointmentsIds.join(",")}) AND physical_happening_id NOT IN (${currentPhysicalHappeningIds.join(",")}));
`);

  await app_db.query(`
DELETE FROM courses WHERE appointment_id NOT IN (${currentAppointmentsIds.join(",")}) AND physical_happening_id NOT IN (${currentPhysicalHappeningIds.join(",")});
`);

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

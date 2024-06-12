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
  const splanQuery = `
  SELECT DISTINCT a.start_date,
              to_timestamp((a.start_time * 60)) as start_time,
              a.end_date,
              to_timestamp((a.end_time * 60))   as end_time,
              (SELECT string_agg((CASE
                                      WHEN p.title IS NOT NULL THEN
                                          concat(p.title, ' ', p.name)
                                      ELSE concat(p.name, ' ', p.first_name)
                  END), ', ')
               FROM splan.share_of_lecture sl
                        JOIN splan.person p
                             ON sl.person_id = p.id
               WHERE sl.physical_happening_id = ph.id
                 AND sl.responsible = true)                           AS lecture,
              ol.name,
              ph.short_name,
              a.extended_info,
              CASE
                  WHEN r.short_name LIKE 'HS%' THEN r.short_name
                  ELSE concat(b.short_name, ' ', r.short_name)
                  END                                                 as room,
              string_agg(DISTINCT CAST(pg.teaching_semester AS VARCHAR), ', ') as teaching_semester,
              a.repeats,
              a.exceptions
FROM splan.appointment a
       JOIN splan.room r ON r.id = a.room_id
       JOIN splan.building b ON r.building_id = b.id
       JOIN splan.physical_happening ph ON ph.id = a.physical_happening_id
       JOIN splan.physical_happening_belongs_to_planning_group_and_org_lecture phpgo
            ON phpgo.physical_happening_id = ph.id
       JOIN splan.org_lecture ol ON phpgo.org_lecture_id = ol.id
       JOIN splan.planning_group pg ON phpgo.planning_group_id = pg.id
       JOIN splan.planning_unit pu on pu.id = ph.planning_unit_id
WHERE ph.planning_unit_id = 87
AND a.start_date >= pu.begin_of_lecture_date
AND a.start_date <= pu.end_of_lecture_date
GROUP BY a.start_date, a.start_time, a.end_date, a.end_time, ol.name, ph.short_name, a.extended_info, a.repeats,
       a.exceptions, ph.id, r.short_name, b.short_name;
  `;
  const res = await splan_db.query(splanQuery);

  // Iteriere über die Ergebnisse und schreibe sie in die SWT-DB
  for (const row of res.rows) {
    let { start_time, end_time, repeats, exceptions } = row;

    start_time = new Date(row.start_date.getTime() + start_time.getTime());
    end_time = new Date(row.end_date.getTime() + end_time.getTime());

    const auslassungenSet = exceptions ? new Set(exceptions.split(";").map(Number)) : new Set();

    const insertCourseResult = await app_db.query(
      `
    INSERT INTO courses ( short_name, name, lecturer, teaching_semester, room, extended_info)
    VALUES ($1, $2, $3, $4, $5, $6) RETURNING id;
    `,
      [row.short_name, row.name, row.lecture, row.teaching_semester, row.room, row.extended_info]
    );

    if (insertCourseResult.rowCount === 0) {
      throw new Error(`Error inserting course ${row.short_name} - ${row.name} into courses table.`);
    }
    const courseId = insertCourseResult.rows[0].id;

    const insertQuery = `
        INSERT INTO appointments (start_time, end_time, course_id)
            VALUES ($1, $2, $3);
            `;

    for (let i = 0; i < repeats; i++) {
      if (!auslassungenSet.has(i)) {
        await app_db.query(insertQuery, [start_time, end_time, courseId]);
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
    await syncAppointments();
    res.json({ message: "Termine erfolgreich geladen." });
  } catch (err: unknown) {
    if (err instanceof Error) {
      console.error("Error executing query", err.message);
    }
    console.error("Error executing query", err);
    res.status(500).json({ message: "Server error", error: err });
  }
}

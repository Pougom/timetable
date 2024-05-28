import { app_db, splan_db } from "./db.js";

export default async function createAppontmentInstans(req, res) {
  try {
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
                to_char(to_timestamp((a.start_time * 60)), 'HH24:MI')   as start_time,
                a.end_date,
                to_char(to_timestamp((a.start_time * 60)), 'HH24:MI')   as end_time,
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
      let { start_date, end_date, repeats, exceptions } = row;
      start_date = new Date(start_date);
      end_date = new Date(end_date);

      const auslassungenSet = exceptions
        ? new Set(exceptions.split(";").map(Number))
        : new Set();

      const insertCourseResult = await app_db.query(
        `
      INSERT INTO courses ( short_name, name, lecturer, teaching_semester, room, extended_info)
      VALUES ($1, $2, $3, $4, $5, $6) RETURNING id;
      `,
        [
          row.short_name,
          row.name,
          row.lecture,
          row.teaching_semester,
          row.room,
          row.extended_info,
        ]
      );

      if (insertCourseResult.rowCount === 0) {
        throw new Error(
          `Error inserting course ${row.short_name} - ${row.name} into courses table.`
        );
      }
      const courseId = insertCourseResult.rows[0].id;

      for (let i = 0; i < repeats; i++) {
        if (!auslassungenSet.has(i)) {
          const insertQuery = `
          INSERT INTO appointments ( start_date, start_time, 
            end_date, end_time,
             course_id)
              VALUES ($1, $2, $3, $4, $5);
              `;
          await app_db.query(insertQuery, [
            start_date,
            row.start_time,
            end_date,
            row.end_time,
            courseId,
          ]);
        }
        // Erhöhe das Startdatum um 7 Tage
        start_date.setDate(start_date.getDate() + 7);
        end_date.setDate(end_date.getDate() + 7);
      }
    }
  } catch (err) {
    console.error("Error executing query", err.stack);
    res.status(500).json({ message: "Server error", error: err });
  }
  res.json({ message: "Termine erfolgreich erstellt" });
}

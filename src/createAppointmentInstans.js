//import pkg from "pg"; // modul Syntax Importiere die Client-Klasse aus dem pg-Modul (PostgreSQL)
//const { Client } = pkg;
import { app_db, splan_db } from "./db.js";
//const { Client } = require('pg'); // nur cjs Syntax

export default async function createAppontmentInstans(req, res) {
  try {
    // Verbindung zur SPLAN-DB herstellen
    // await splanClient.connect();

    // Verbindung zur SWT-DB herstellen
    //await swtClient.connect();
   // const QueryResult = await splan_db.query("SELECT * FROM splan.appointment"); 
    // Erstelle die Tabelle in der SWT-DB
    const createTableQuery = `DO $$
    BEGIN
        -- Prüfen, ob die Tabelle existiert
        IF NOT EXISTS (SELECT 1 FROM information_schema.tables WHERE table_name = 'termine') THEN
            -- Tabelle erstellen, wenn sie nicht existiert
            CREATE TABLE termine (
                id SERIAL PRIMARY KEY,
                start_date DATE,
                start_time TIME,
                end_date DATE,
                end_time TIME,
                short_name VARCHAR(255),
                name VARCHAR(255),
                lecturer VARCHAR(255),
                teaching_semester VARCHAR(255),
                room VARCHAR(255),
                extended_info VARCHAR(255)
            );
        ELSE
            -- Alle Zeilen in der vorhandenen Tabelle löschen
            EXECUTE 'DELETE FROM termine';
        END IF;
    END $$;`;
    await app_db.query(createTableQuery);

    // Hole die Daten aus der SPLAN-DB
    const splanQuery = `SELECT DISTINCT
    a.start_date,
    to_char(to_timestamp((a.start_time * 60)), 'HH24:MI') as start_time,
    a.end_date,
    to_char(to_timestamp((a.start_time * 60)), 'HH24:MI') as end_time,
    concat(p.name,' ',p.first_name) as lecture,
    p.title ,
    ol.name ,
    ph.short_name ,
    a.extended_info ,
    
    --splan.person.name ,
    CASE 
        WHEN r.short_name LIKE 'HS%' THEN r.short_name
        ELSE textcat(b.short_name, r.short_name)
    END as room,

    -- org_group.short_name ,
    pg.teaching_semester ,
    a.repeats ,
    a.exceptions 
	FROM splan.appointment a
	JOIN splan.room r ON r.id = a.room_id
	JOIN splan.building b ON r.building_id = b.id
	JOIN splan.physical_happening ph ON ph.id = a.physical_happening_id
	JOIN splan.share_of_lecture sol ON sol.physical_happening_id = ph.id
	JOIN splan.person p ON sol.person_id = p.id
	JOIN splan.physical_happening_belongs_to_planning_group_and_org_lecture phpgo ON phpgo.physical_happening_id = ph.id
	JOIN splan.org_lecture ol ON phpgo.org_lecture_id = ol.id
	JOIN splan.planning_group pg ON phpgo.planning_group_id = pg.id
	JOIN splan.org_group og ON pg.org_group_id = og.id
	JOIN splan.planning_unit pu on pu.id = ph.planning_unit_id
	WHERE
    ph.planning_unit_id = 87 --'".$planungseinheit."'
    --and p."name" = 'Netze'
    and a.start_date >= pu.begin_of_lecture_date
    and a.start_date <= pu.end_of_lecture_date 
    AND og.id IN (
        '23',   -- Wi
        '252',  -- Wi Dual
        '32',   -- SP M
        '34',   -- SP RC
        '22',   -- IM
        '24',   -- Winfo
        '285',  -- Winfo Dual
        '272',  -- EA
        '273',  -- EA Dual
        '269',  -- IS
        '270',  -- IS Dual
        '317',  -- DS
        '318',  -- DS Dual
        '28',   -- Master DM
        '268',  -- Master IIS
        '286',  -- Master UR
        '244',  -- MTK
        '57',   -- Bionik
        '202',  -- Bionik Dual
        '35',   -- Wing
        '303',  -- MB
        '304',  -- MB Dual
        '260',  -- Master BE
        '262',  -- Master MB
        '264',  -- Wahlmodule MB
        '329',  -- Sustainable Engineering and Management
        '330',  -- Robotik und Automatisierung
        '331',  -- Robotik und Automatisierung dual
        '245',  -- Externe
        '10000'
    )`;
    const res = await splan_db.query(splanQuery);

    // Funktion zum Konvertieren von Minuten in das TIME-Format HH:MM
    function minutesToTime(minutes) {
      const hours = Math.floor(minutes / 60);
      const mins = minutes % 60;
      return `${String(hours).padStart(2, "0")}:${String(mins).padStart(
        2,
        "0"
      )}:00`;
    }

    // Iteriere über die Ergebnisse und schreibe sie in die SWT-DB
    for (const row of res.rows) {
      let { start_date,end_date, repeats, exceptions } = row;
      start_date = new Date(start_date);
      end_date = new Date(end_date);
     // start_time = minutesToTime(parseInt(start_time)); 
     // end_time = minutesToTime(parseInt(end_time));// Konvertiere start_time in das TIME-Format
      const auslassungenSet = exceptions
        ? new Set(exceptions.split(",").map(Number))
        : new Set();

      for (let i = 0; i < repeats; i++) {
        if (!auslassungenSet.has(i)) {
          const insertQuery = `INSERT INTO termine ( start_date, start_time, end_date,
                end_time, short_name, name, lecturer, teaching_semester, room, extended_info)
              VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10);`;
          await app_db.query(insertQuery, [
            start_date ,
            row.start_time,
            end_date ,
            row.end_time,
            row.short_name,
            row.name,
            row.lecture,
            row.teaching_semester,
            row.room,
            row.extended_info,
            
          ]);
        }
        // Erhöhe das Startdatum um 7 Tage
        start_date.setDate(start_date.getDate() + 7);
        end_date.setDate(end_date.getDate() + 7);

      }
    }
  } catch (err) {
    console.error("Error executing query", err.stack);
  } finally {
    // Schließe die Verbindungen
    //await splan_db.end();
    // await app_db.end();
  }
  res.json({ message: "Termine erfolgreich erstellt" });
}

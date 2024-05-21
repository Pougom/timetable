WITH flughafen AS (
    SELECT DISTINCT
        person.status AS "pstatus",
        CASE to_char(appointment.start_date, 'Dy')
            WHEN 'Mon' THEN 'Mo'
            WHEN 'Tue' THEN 'Di'
            WHEN 'Wed' THEN 'Mi'
            WHEN 'Thu' THEN 'Do'
            WHEN 'Fri' THEN 'Fr'
            WHEN 'Sat' THEN 'Sa'
        END AS "wochentag",
        to_char(appointment.start_date, 'DD.MM.YYYY') AS "datum",
        CASE
            WHEN appointment.start_time >= '1200' THEN 'nach Absprache'
            ELSE to_char(to_timestamp((appointment.start_time * 60)), 'HH24:MI')
        END AS "uhrzeit",
        org_lecture.name AS "pruefung",
        org_lecture.import_id AS "hisnr",
        person.name AS "pruefer",
        org_group.short_name AS "studiengang",
        -- planning_group.teaching_semester as "semester",
        org_lecture.examination_semester AS "semester",
        CASE 
            WHEN room.short_name LIKE 'HS%' OR room.short_name LIKE 'Mensa' THEN room.short_name
            ELSE textcat(building.short_name, room.short_name)
        END AS "raum",
        appointment.extended_info AS "bemerkung",
        appointment.id AS "buchungsnr"
    FROM
        splan.share_of_lecture,
        splan.person,
        splan.org_group,
        splan.physical_happening,
        splan.appointment,
        splan.org_lecture,
        splan.physical_happening_belongs_to_planning_group_and_org_lecture,
        splan.room,
        splan.building,
        splan.planning_group
    WHERE
        room.id = appointment.room_id
        AND room.building_id = building.id
        AND person.status IN ('3', '4', '6')
        AND share_of_lecture.physical_happening_id = physical_happening.id
        AND share_of_lecture.person_id = person.id
        AND physical_happening_belongs_to_planning_group_and_org_lecture.org_lecture_id = org_lecture.id
        AND physical_happening_belongs_to_planning_group_and_org_lecture.physical_happening_id = physical_happening.id
        AND physical_happening_belongs_to_planning_group_and_org_lecture.planning_group_id = planning_group.id
        AND physical_happening.booking_type = '4'
        AND physical_happening.planning_unit_id = 87 --".$planungseinheit."
        AND physical_happening.id = appointment.physical_happening_id
        AND planning_group.org_group_id = org_group.id
        AND to_char(to_timestamp((appointment.start_time * 60)), 'HH24:MI') <> '20:00'
        AND org_group.id IN (
            '272', -- EA
            '273', -- EA Dual
            '269', -- B.Sc. IS
            '270', -- B.Sc. IS-Dual
            '317', -- B.Sc. DS
            '318', -- B.Sc. DS-Dual
            '24', -- B.Sc. Winfo BO
            '285', -- B.Sc. Winfo Dual
            '23', -- B.A. Wirt. BO (vorher 23)253
            '252', -- B.A. Wirt. BO Dual
            '22', -- B.A. IM
            '28', -- M.A. DM
            '268', -- Master IIS
            '286', -- Master UR
            '244', -- Mechatronik
            '57', -- Bionik
            '35', -- Wirtschaftsingenieurwesen
            '303', -- Bachelor Maschinenbau
            '262', -- Master Maschinenbau
            '260', -- Master Business Engineering
            '329', -- Sustainable Engineering and Management
            '330', -- Robotik und Automatisierung
            '10000' -- dummy
        )
),
flug_gr AS (
    SELECT 
        "wochentag", "datum", "uhrzeit", "studiengang", "pruefung", "raum", "buchungsnr", "hisnr", COUNT(*)
    FROM 
        flughafen
    GROUP BY 
        "wochentag", "datum", "uhrzeit", "studiengang", "pruefung", "raum", "buchungsnr", "hisnr"
    HAVING COUNT(*) > 1
),
flug_gr_fin AS (
    SELECT DISTINCT 
        f1."pstatus", f1."wochentag", f1."datum", f1."uhrzeit", f1."studiengang", f1."pruefung", f1."pruefer", f1."raum", f1."bemerkung"
    FROM 
        flughafen AS f1, flug_gr AS f2
    WHERE 
        f1."wochentag" = f2."wochentag"
        AND f1."datum" = f2."datum"
        AND f1."uhrzeit" = f2."uhrzeit"
        AND f1."studiengang" = f2."studiengang"
        AND f1."pruefung" = f2."pruefung"
        AND f1."raum" = f2."raum"
        AND f1."pstatus" IN ('3', '4', '6')
        AND f1."buchungsnr" = f2."buchungsnr"
        AND f1."pruefer" LIKE '% %'
),
flug_e AS (
    SELECT 
        "wochentag", "datum", "uhrzeit", "studiengang", "pruefung", "raum", "buchungsnr", "hisnr", COUNT(*)
    FROM 
        flughafen
    GROUP BY 
        "wochentag", "datum", "uhrzeit", "studiengang", "pruefung", "raum", "buchungsnr", "hisnr"
    HAVING COUNT(*) = 1
),
flug_e_fin AS (
    SELECT DISTINCT 
        f1."pstatus", f1."wochentag", f1."datum", f1."uhrzeit", f1."studiengang", f1."pruefung", f1."pruefer", f1."raum", f1."bemerkung"
    FROM 
        flughafen AS f1, flug_e AS f2
    WHERE 
        f1."wochentag" = f2."wochentag"
        AND f1."datum" = f2."datum"
        AND f1."uhrzeit" = f2."uhrzeit"
        AND f1."studiengang" = f2."studiengang"
        AND f1."pruefung" = f2."pruefung"
        AND f1."raum" = f2."raum"
        AND f1."pstatus" IN ('3', '4', '6')
        AND f1."buchungsnr" = f2."buchungsnr"
    ORDER BY 
        f1."datum"
)
-- Ausgabe
SELECT DISTINCT 
    "datum", "uhrzeit", "pruefung", "pruefer", "raum", "bemerkung"
FROM 
    flug_gr_fin -- Gruppen
UNION ALL
SELECT DISTINCT 
    "datum", "uhrzeit", "pruefung", "pruefer", "raum", "bemerkung"
FROM 
    flug_e_fin -- Einzelpruefer
ORDER BY 
    "datum", "uhrzeit", "pruefung", "pruefer", "raum";

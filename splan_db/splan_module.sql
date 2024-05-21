SELECT DISTINCT
    CASE to_char(splan.appointment.start_date, 'Dy')
        WHEN 'Mon' THEN '1'
        WHEN 'Tue' THEN '2'
        WHEN 'Wed' THEN '3'
        WHEN 'Thu' THEN '4'
        WHEN 'Fri' THEN '5'
        WHEN 'Sat' THEN '6'
    END AS "wochentag",
    to_char(splan.appointment.start_date, 'YYYY.MM.DD') AS "datum",-- 'DD.MM.YYYY'
    CASE to_char(to_timestamp((splan.appointment.start_time * 60)), 'HH24:MI')
        WHEN '20:00' THEN 'nach Absprache'
        ELSE to_char(to_timestamp((splan.appointment.start_time *60)), 'HH24:MI')
    END AS "uhrzeit",
    splan.appointment.start_time,
    splan.org_lecture.name AS "veranstaltung",
    splan.appointment.extended_info AS "bemerkung",
    splan.person.title AS "titel",
    splan.person.name AS "dozent",
    CASE 
        WHEN room.short_name LIKE 'HS%' THEN splan.room.short_name
        ELSE textcat(splan.building.short_name, splan.room.short_name)
    END AS "raum",
    -- org_group.short_name as "studiengang",
    splan.planning_group.teaching_semester AS "semester",
    splan.appointment.repeats AS "wiederholungen",
    splan.appointment.exceptions AS "ausnahmen"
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
    AND share_of_lecture.physical_happening_id = physical_happening.id
    AND share_of_lecture.person_id = person.id
    AND physical_happening_belongs_to_planning_group_and_org_lecture.org_lecture_id = org_lecture.id
    AND physical_happening_belongs_to_planning_group_and_org_lecture.physical_happening_id = physical_happening.id
    AND physical_happening_belongs_to_planning_group_and_org_lecture.planning_group_id = planning_group.id
    AND physical_happening.planning_unit_id = 87 --'".$planungseinheit."'
    AND physical_happening.id = appointment.physical_happening_id
    AND planning_group.org_group_id = org_group.id
    and physical_happening."name" = 'Netze'
    AND org_group.id IN (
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
    )
ORDER BY  "datum","uhrzeit";



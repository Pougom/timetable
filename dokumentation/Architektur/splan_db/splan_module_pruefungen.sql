SELECT DISTINCT
    CASE to_char(a.start_date, 'Dy')
        WHEN 'Mon' THEN '1'
        WHEN 'Tue' THEN '2'
        WHEN 'Wed' THEN '3'
        WHEN 'Thu' THEN '4'
        WHEN 'Fri' THEN '5'
        WHEN 'Sat' THEN '6'
    END AS "wochentag",
    to_char(a.start_date, 'YYYY.MM.DD') AS "datum",-- 'DD.MM.YYYY'
    CASE to_char(to_timestamp((a.start_time * 60)), 'HH24:MI')
        WHEN '20:00' THEN 'nach Absprache'
        ELSE to_char(to_timestamp((a.start_time *60)), 'HH24:MI')
    END AS "uhrzeit",
    concat(p.name,' ',p.first_name) as "dozent",
    a.start_time,
    ol.name AS "veranstaltung",
    a.extended_info AS "bemerkung",
    p.title AS "titel",
    --splan.person.name AS "dozent",
    CASE 
        WHEN r.short_name LIKE 'HS%' THEN r.short_name
        ELSE textcat(b.short_name, r.short_name)
    END AS "raum",
    -- org_group.short_name as "studiengang",
    pg.teaching_semester AS "semester",
    a.repeats AS "wiederholungen",
    a.exceptions AS "ausnahmen",
    a.extended_info AS "bemerkung",
    p.status as "status",
    ph.booking_type as "prüfung"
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
    and ph.booking_type = '4' -- "0" = Feiertage, "1" = Info Veranstaltungen(unklar), "2" = Veranstaltungen, "3" =Einführungswochen/Orientierungswochen, "4" = Prüfungen, "5" und "6" unklar
    and p.status IN ('3', '4', '6') -- "3,4,6" = Prof. Prüfungsberechtigt
    --and p."name" = 'Netze'
    --and a.start_date >= pu.begin_of_lecture_date
    --and a.start_date <= pu.end_of_lecture_date 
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
    )
ORDER BY  "datum","uhrzeit";

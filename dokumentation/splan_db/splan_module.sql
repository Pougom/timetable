SELECT distinct CASE to_char(appointment.start_date, 'Dy')
                    WHEN 'Mon' Then '1'
                    WHEN 'Tue' Then '2'
                    WHEN 'Wed' Then '3'
                    WHEN 'Thu' Then '4'
                    WHEN 'Fri' Then '5'
                    WHEN 'Sat' Then '6' END
                                                              as "wochentag",
                to_char(appointment.start_date, 'DD.MM.YYYY') as "datum",
                CASE to_char(to_timestamp((appointment.start_time * 60)), 'HH24:MI')
                    WHEN '20:00'
                        THEN 'nach Absprache'
                    ELSE to_char(to_timestamp((appointment.start_time * 60)),
                                 'HH24:MI') END               as "uhrzeit",
                org_lecture.name                              as "veranstaltung",
                appointment.extended_info                     as "bemerkung",
                person.title                                  as "titel",
                person.name                                   as "dozent",
-- Raum - wenn zugewiesen, Kommentarzeichen weg
                CASE room.short_name LIKE 'HS%'
                    WHEN TRUE THEN room.short_name
                    WHEN FALSE THEN CONCAT(building.short_name, room.short_name)
                    END
                                                              as "raum",
-- org_group.short_name as "studiengang",
                planning_group.teaching_semester              as "semester",
                appointment.repeats                           as "wiederholungen",
                appointment.exceptions                        as "ausnahmen"
FROM splan.share_of_lecture,
     splan.person,
     splan.org_group,
     splan.physical_happening,
     splan.appointment,
     splan.org_lecture,
     splan.physical_happening_belongs_to_planning_group_and_org_lecture,
     splan.room,
     splan.building,
     splan.planning_group
WHERE room.id = appointment.room_id
  and room.building_id = building.id
  and
-- Person
    share_of_lecture.physical_happening_id = physical_happening.id
  and share_of_lecture.person_id = person.id
  and physical_happening_belongs_to_planning_group_and_org_lecture.org_lecture_id =
      org_lecture.id
  and physical_happening_belongs_to_planning_group_and_org_lecture.physical_happening_id
    = physical_happening.id
  and physical_happening_belongs_to_planning_group_and_org_lecture.planning_group_id =
      planning_group.id
  and
-- 4 --> Pruefung, 3 --> Vorlesung
-- physical_happening.booking_type = '3' and
    physical_happening.planning_unit_id = 87 ---VARIABLE INPUT
  and physical_happening.id = appointment.physical_happening_id
  and
-- Veranstaltung
    planning_group.org_group_id = org_group.id
  and
-- Die 20:00 Veranstaltungen nicht auf der Anzeige ausgeben
-- to_char(to_timestamp((appointment.start_time * 60)-3600), 'HH24:MI') <> '20:00' and
-- nur die Veranstaltungen, die ab Oktober starten - also keine Vorwochen oder Pruefungen
-- am 8.12.2022 auskommentiert, da sowieso zw. Prüfungen und Vorlesungen unterschieden wird
-- to_char(appointment.start_date, 'DD') >= '".$starttag."' and
-- to_char(appointment.start_date, 'MM') >= '".$startmonat."' and
    org_group.id IN (
                     '23', -- Wi
                     '252', -- Wi Dual
                     '32', -- SP M
                     '34', -- SP RC
                     '22', -- IM
                     '24', -- Winfo
                     '285', -- Winfo Dual
                     '272', -- EA
                     '273', -- EA Dual
                     '269', -- IS
                     '270', -- IS Dual
                     '317', -- DS
                     '318', -- DS Dual
                     '28', -- Master DM
                     '268', -- Master IIS
                     '286', -- Master UR
                     '244', -- MTK
                     '57', -- Bionik
                     '202', -- Bionik Dual
                     '35', -- Wing
                     '303', -- MB
                     '304', -- MB Dual
        -- '121', -- Master MTK
                     '260', -- Master BE
                     '262', -- Master MB
                     '264', -- Wahlmodule MB
                     '329', -- Sustainable Engineering and Management
                     '330', -- Robotik und Automatisierung
                     '331', -- Robotik und Automatisierung dual
                     '245', -- Externe
                     '10000')
order by "uhrzeit";

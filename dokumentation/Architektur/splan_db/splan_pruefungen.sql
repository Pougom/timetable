WITH flughafen as (SELECT distinct person.status                                                                as "pstatus",
                                   CASE to_char(appointment.start_date, 'Dy')
                                       WHEN 'Mon' Then 'Mo'
                                       WHEN 'Tue' Then 'Di'
                                       WHEN 'Wed' Then 'Mi'
                                       WHEN 'Thu' Then 'Do'
                                       WHEN 'Fri' Then 'Fr'
                                       WHEN 'Sat'
                                           Then 'Sa' END                                                        as "wochentag",
                                   to_char(appointment.start_date, 'DD.MM.YYYY')                                as "datum",
                                   CASE
                                       WHEN appointment.start_time >= '1200' THEN 'nach Absprache'
                                       ELSE to_char(to_timestamp((appointment.start_time * 60)), 'HH24:MI') END as "uhrzeit",
                                   org_lecture.name                                                             as "pruefung",
                                   org_lecture.import_id                                                        as "hisnr",
                                   person.name                                                                  as "pruefer",
                                   org_group.short_name                                                         as "studiengang",
--planning_group.teaching_semester as "semester",
                                   org_lecture.examination_semester                                             as "semester",
                                   CASE room.short_name LIKE 'HS%' OR room.short_name LIKE 'Mensa'
                                       WHEN TRUE THEN room.short_name
                                       WHEN FALSE
                                           THEN CONCAT(building.short_name, room.short_name) END                as "raum",
                                   appointment.extended_info                                                    as "bemerkung",
                                   appointment.id                                                               as "buchungsnr"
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
                   WHERE
-- Raum
                       room.id = appointment.room_id
                     and room.building_id = building.id
                     and person.status IN ('3', '4', '6')
                     and share_of_lecture.physical_happening_id = physical_happening.id
                     and share_of_lecture.person_id = person.id
                     and physical_happening_belongs_to_planning_group_and_org_lecture.org_lecture_id =
                         org_lecture.id
                     and physical_happening_belongs_to_planning_group_and_org_lecture.physical_happening_id
                       = physical_happening.id
                     and physical_happening_belongs_to_planning_group_and_org_lecture.planning_group_id =
                         planning_group.id
                     and physical_happening.booking_type = '4'
                     and physical_happening.planning_unit_id = 87
                     and --- VARIABLE INPUT
                       physical_happening.id = appointment.physical_happening_id
                     and planning_group.org_group_id = org_group.id
                     and to_char(to_timestamp((appointment.start_time * 60)), 'HH24:MI') <> '20:00'
                     and org_group.id IN (
-- ###############################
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
-- ###### FB6 ######
                                          '244', -- Mechatronik
                                          '57', -- Bionik
                                          '35', -- Wirtschaftsingenieurwesen
                                          '303', -- Bachelor Maschinenbau
                                          '262', -- Master Maschinenbau
                                          '260', -- Master Business Engineering
                                          '329', -- Sustainable Engineering and Management
                                          '330', -- Robotik und Automatisierung
                                          '10000' -- dummy
                       )),
-- Die Gruppen werden selektiert und als view -flug_gr- gespeichert
     flug_gr as (SELECT "wochentag",
                        "datum",
                        "uhrzeit",
                        "studiengang",
                        "pruefung",
                        "raum",
                        "buchungsnr",
                        "hisnr",
                        count(*)
                 from flughafen
                 GROUP BY "wochentag", "datum", "uhrzeit", "studiengang", "pruefung", "raum",
                          "buchungsnr", "hisnr"
                 HAVING COUNT(*) > 1),
-- Die Gruppen (aus Gruppen und Einzel) werden als finale view -flug_gr_fin- gespeichert
     flug_gr_fin as (select distinct f1."pstatus",
                                     f1."wochentag",
                                     f1."datum",
                                     f1."uhrzeit",
                                     f1."studiengang",
                                     f1."pruefung",
                                     f1."pruefer",
                                     f1."raum",
                                     f1."bemerkung"
                     from flughafen as f1,
                          flug_gr as f2
                     where f1."wochentag" = f2."wochentag"
                       and f1."datum" = f2."datum"
                       and f1."uhrzeit" = f2."uhrzeit"
                       and f1."studiengang" = f2."studiengang"
                       and f1."pruefung" = f2."pruefung"
                       and f1."raum" = f2."raum"
                       and f1."pstatus" IN ('3', '4', '6')
                       and f1."buchungsnr" = f2."buchungsnr"
                       and (f1."pruefer" LIKE '% %')),
-- bei der Liste wird auf ein Leerezichen im Namen, wie es bei den Gruppen vorhanden ist getriggert
-- Achtung: Ist ein Name mit Leerzeichen in einer Gruppe vorhanden, wird dieser ebenfalls angezeigt
-- entweder lebt man mit diesem Schoenheitsfehler, oder im Starplan wird der Name anders dargestellt.
-- die Pruefungen mit nur einem Pruefer (ohne Spalte Pruefer)
     flug_e as (SELECT "wochentag",
                       "datum",
                       "uhrzeit",
                       "studiengang",
                       "pruefung",
                       "raum",
                       "buchungsnr",
                       "hisnr",
                       count(*)
                from flughafen
                GROUP BY "wochentag", "datum", "uhrzeit", "studiengang", "pruefung", "raum",
                         "buchungsnr", "hisnr"
                HAVING COUNT(*) = 1),
-- die Spalte Pruefer wird hinzugefuegt
     flug_e_fin as (select distinct f1."pstatus",
                                    f1."wochentag",
                                    f1."datum",
                                    f1."uhrzeit",
                                    f1."studiengang",
                                    f1."pruefung",
                                    f1."pruefer",
                                    f1."raum",
                                    f1."bemerkung"
                    from flughafen as f1,
                         flug_e as f2
                    where f1."wochentag" = f2."wochentag"
                      and f1."datum" = f2."datum"
                      and f1."uhrzeit" = f2."uhrzeit"
                      and f1."studiengang" = f2."studiengang"
                      and f1."pruefung" = f2."pruefung"
                      and f1."raum" = f2."raum"
                      and f1."pstatus" IN ('3', '4', '6')
                      and f1."buchungsnr" = f2."buchungsnr"
                    order by f1."datum")
-- Ausgabe
select distinct "datum", "uhrzeit", "pruefung", "pruefer", "raum", "bemerkung"
from flug_gr_fin -- Gruppen
union all
select distinct "datum", "uhrzeit", "pruefung", "pruefer", "raum", "bemerkung"
from flug_e_fin -- Einzelpruefer
order by "datum", "uhrzeit", "pruefung", "pruefer", "raum";

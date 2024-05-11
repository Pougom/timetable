--- Liste der Campusse
SELECT id, name, short_name
FROM splan.location;

--- Liste aller Kurse
SELECT ph.id,
       ph.short_name,
       ol.name,
       a.start_date,
       a.start_time / 60             AS "Start Time",
       a.end_date,
       a.end_time / 60               AS "End Time",
       r.short_name                  AS "Room Name",
       (SELECT string_agg(p.title || ' ' || p.name, ', ')
        FROM splan.share_of_lecture sl
                 JOIN splan.person p
                      ON sl.person_id = p.id
        WHERE sl.physical_happening_id = ph.id
          AND sl.responsible = true) AS "Professor",
       pu.name                       AS "Semester",
       a.extended_info,
       a.id,
       a.repeats,
       a.repeat_unit,
       ol.cycle,
       ol.teaching_units_per_week,
       ol.teaching_semester,
       ph.visible_on_web,
       ph.happening_type,
       ph.booking_type,
       ph.version,
       a.version,
       ol.version
FROM splan.physical_happening ph
         LEFT JOIN splan.physical_happening_belongs_to_planning_group_and_org_lecture pg_ol
                   ON ph.id = pg_ol.physical_happening_id
         LEFT JOIN splan.org_lecture ol
                   ON pg_ol.org_lecture_id = ol.id
         LEFT JOIN splan.appointment a
                   ON a.physical_happening_id = ph.id
         LEFT JOIN splan.room r
                   ON a.room_id = r.id
         LEFT JOIN splan.planning_unit pu
                   ON ph.planning_unit_id = pu.id
WHERE ph.planning_unit_id = 87
ORDER BY ph.short_name, ph.version, a.start_date;

--- Alle Semester (Geordnet nach Standort)
-- cycle_in_year - 1=Sommer, 0=Winter
SELECT id,
       version,
       short_name,
       name,
       begin_of_lecture_date,
       end_of_lecture_date,
       cycle_in_year,
       (SELECT name FROM splan.location l WHERE l.id = pu.default_location_id) AS "Location"
FROM splan.planning_unit pu
ORDER BY begin_of_lecture_date DESC, short_name;

--- Neueste änderungen
SELECT pu.id,
       pu.app_id,
       pu.new_date,
       pu.new_duration,
       pu.new_room
FROM splan.app_change_event pu
         INNER JOIN (SELECT app_id,
                            MAX(id) AS max_id
                     FROM splan.app_change_event
                     GROUP BY app_id) AS max_ids ON pu.id = max_ids.max_id
ORDER BY pu.planning_unit_id DESC, pu.app_id DESC, pu.version, pu.id DESC;


SELECT physical_happening_id,
       COUNT(physical_happening_id),
       (SELECT ph.name FROM physical_happening ph WHERE ph.id = a.physical_happening_id)
FROM appointment a
GROUP BY a.physical_happening_id
HAVING COUNT(physical_happening_id) > 1
ORDER BY physical_happening_id DESC;

CREATE TABLE course
(
    id                SERIAL PRIMARY KEY,
    event_name        character varying(255) NOT NULL,
    lecturer          character varying(255) NOT NULL,
    teaching_semester integer                NOT NULL,
    room              character varying(100) NOT NULL,
    comment           text
);

CREATE TABLE timetable
(
    id         SERIAL PRIMARY KEY,
    start_time time without time zone NOT NULL,
    start_date date                   NOT NULL,
    end_time   time without time zone NOT NULL,
    end_date   date                   NOT NULL,
    course_id  integer                NOT NULL REFERENCES course (id)
);

--- TEST DATEN
INSERT INTO course (event_name, lecturer, teaching_semester, room, comment)
VALUES ('Mathematik', 'Prof. Dr. Müller', 1, 'A 101', 'Keine Kommentare'),
       ('Informatik', 'Prof. Dr. Schmidt', 1, 'A 102', 'Keine Kommentare'),
       ('Physik', 'Prof. Dr. Meier', 1, 'A 103', 'Keine Kommentare'),
       ('Chemie', 'Prof. Dr. Schulz', 1, 'A 104', 'Keine Kommentare'),
       ('Biologie', 'Prof. Dr. Fischer', 1, 'A 105', 'Keine Kommentare'),
       ('Geschichte', 'Prof. Dr. Weber', 1, 'A 106', 'Keine Kommentare'),
       ('Geographie', 'Prof. Dr. Wagner', 1, 'A 107', 'Keine Kommentare'),
       ('Sport', 'Prof. Dr. Hoffmann', 1, 'A 108', 'Keine Kommentare'),
       ('Kunst', 'Prof. Dr. Schäfer', 1, 'A 109', 'Keine Kommentare'),
       ('Musik', 'Prof. Dr. Richter', 1, 'A 110', 'Keine Kommentare');

DO $$
DECLARE
    start_date DATE := CURRENT_DATE;
    end_date DATE := CURRENT_DATE;
    course INT;
BEGIN
        FOR course IN 1..10 LOOP
            INSERT INTO timetable (start_date, start_time, end_date, end_time, course_id)
            VALUES (current_date, '09:00:00', current_date, '10:00:00', course);
        END LOOP;
END $$;

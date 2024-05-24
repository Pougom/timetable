--- CREATE TABLES
CREATE TABLE courses
(
    id                SERIAL PRIMARY KEY,
    short_name        varchar(25)  NOT NULL,
    name              varchar(100) NOT NULL,
    lecturer          varchar(255) NOT NULL,
    teaching_semester integer      NOT NULL,
    room              varchar(15)  NOT NULL,
    comment           text
);

CREATE TABLE timetable
(
    id         SERIAL PRIMARY KEY,
    start_time time without time zone NOT NULL,
    start_date date                   NOT NULL,
    end_time   time without time zone NOT NULL,
    end_date   date                   NOT NULL,
    course_id  integer                NOT NULL REFERENCES courses (id)
);

CREATE TABLE users
(
    id         SERIAL PRIMARY KEY,
    email      varchar(100) NOT NULL UNIQUE,
    username   varchar(100) NOT NULL UNIQUE,
    "password" varchar(64)  NOT NULL,
    isAdmin    BOOLEAN      NOT NULL DEFAULT FALSE
);
--- ADMIN USER (admin:admin)
INSERT INTO users (email, username, password, isAdmin)
VALUES ('swt.fb5@w-hs.de', 'admin', '$2b$10$qH/LajiFoJMQA/sN41j66ezc6bx3/L0KJrT9x1WKySfw/68C2GHzG', true);

CREATE TABLE sessions
(
    sid    VARCHAR      NOT NULL COLLATE "default",
    sess   JSON         NOT NULL,
    expire TIMESTAMP(6) NOT NULL,
    PRIMARY KEY (sid)
);

INSERT INTO courses (short_name, name, lecturer, teaching_semester, room, comment)
VALUES ('ANR', 'Angewandte Robotik', 'Prof. Dr. Naber', 1, 'Innocent', 'mündlich'),
       ('BLB2', 'Leichtbau für Bionik 2', 'Prof. Dr. Sauer', 5, '1.0.07 LB', 'mündlich'),
       ('BOS', 'Betriebsorganisation', 'Prof. Dr. Brast', 3, '5.0.12', 'mündlich'),
       ('BPH', 'Physik', 'Prof.Dr. Maß', 2, '1.0.05 PHY', 'V'),
       ('BSE1', 'Bionische Sensorik 1', 'Prof.Dr. Seidl', 4, 'HS4', 'V'),
       ('BSE 1_P', 'Praktikum Bionische Sensorik 1', 'Prof.Dr. Seidl', 4, '1.0.05 SEN', 'P/2 uW'),
       ('BSE2', 'Bionische Sensorik 2', 'Prof.Dr. Seidl', 5, '6.1.01.1', 'mündlich'),
       ('BSY', 'Betriebssysteme', 'Prof.Dr. Kroesen', 2, '1.2.04 ET', 'mündlich'),
       ('BUB', 'Buchführung und Bilanzierung', 'Prof. Dr. Brast', 1, '5.0.12', 'mündlich'),
       ('BUI', 'Business Intelligence Grundlagen', 'Prof.Dr. Priemer', 4, '2.0.01 BI', 'V'),
       ('BUI_P', 'Business Intelligence Grundlagen', 'Prof.Dr. Priemer', 4, '2.0.01 BI', 'V'),
       ('BWL', 'Betriebswirtschaftslehre', 'Prof. Dr. Brast', 2, '5.0.12', 'mündlich'),
       ('B WPM OPT', 'WPM Praktische Optimierung', 'Prof. Dr. Kaufmann', 5, '1.1.10 ET', 'V'),
       ('B WPM RA', 'WPM Rechnerarchitektur', 'Prof. Dr. Kaufmann', 4, '4.1.01 TI 1', 'V/P'),
       ('BWR', 'Betriebswirtschaftliches Rechnungswesen', 'Prof. Dr. Brast', 4, '5.0.12', 'mündlich'),
       ('EAI', 'Enterprise Application Integration', 'Prof.Dr. Schulten', 3, '1.1.10 ET', 'mündlich'),
       ('EMG', 'Energy Management', 'Prof. Dr. Bühren', 3, '5.1.02 MTK1', 'mündlich'),
       ('EMR', 'Embedded Robotics', 'Prof.Dr. Just', 2, '5.0.04', 'V'),
       ('EMR_P', 'Praktikum Embedded Robotics', 'Prof.Dr. Just', 2, '5.0.04', 'P'),
       ('FEM', 'Grundlagen der Finiten Elemente Methode', 'Prof. Dr. Sauer', 4, '1.1.09 ET', 'V'),
       ('FEM_P', 'Praktikum Finite Elemente Methode', 'Prof. Dr. Sauer', 4, '6.1.01 CAx', 'P/2'),
       ('FES', 'Fertigungssysteme', 'Prof.Dr. Heßing', 4, '1.2.10 MA', 'V'),
       ('FES_P', 'Fertigungssysteme', 'Prof.Dr. Heßing', 4, '6.1.01 CAx', 'P/2'),
       ('FET', 'Fertigungstechnik', 'Prof.Dr. Heßing', 2, '1.2.12 MA', 'U gW'),
       ('FS WI-EN', 'Fachsprache Wirtschaftsenglisch', 'Dr. Winkelräth', 2, '2.2.06 WI', 'S, Kurs C'),
       ('FTL', 'Fertigungstechnik für den Leichtbau', 'Prof.Dr. Heßing', 3, '5.0.05', 'mündlich'),
       ('GDM', 'Grundzüge des Managements', 'Prof. Dr. Ettl', 4, '1.1.08 ET', 'Gr. B'),
       ('GDP2', 'Grundlagen der Programmierung  2', 'Prof.Dr. Meyer', 2, '1.1.08 ET', 'V'),
       ('GFE_P', 'Praktikum Grundlagen der Finiten Element Methode', 'Prof. Dr. Sauer', 4, '6.1.01 CAx', 'P'),
       ('GFT', 'Grundlagen der Fertigungstechnik', 'Prof.Dr. Ibach', 3, '5.0.08', 'mündlich'),
       ('GIP 2', 'Grundlagen der Informatik und Programmierung 2', 'Prof. Dr. Vierjahn', 2, 'HS2', 'V'),
       ('GrundzügeManagement', 'Grundzüge des Managements', 'Prof.Dr. Figura', 4, '2.2.07 WiPool',
        'Anmeld. in Moodle Gr. A / B'),
       ('GRW', 'Grundlagen Rechnungswesen', 'Prof. Dr. Pietschmann', 2, '3.1.02 SWT1', 'Onlinetest 1 '),
       ('GWI', 'Wirtschaftsinformatik', 'Prof.Dr. Pulst', 2, 'HS2', 'V am 25.4 -HS3!'),
       ('GWK1 Bionik', 'Grundlagen der Werkstoffkunde 1', 'Prof.Dr. Ibach', 1, '5.0.08', 'mündlich'),
       ('GWK1 MB MTK', 'Grundlagen der Werkstoffkunde 1', 'Prof.Dr. Ibach', 1, '5.0.08', 'mündlich'),
       ('GWK2', 'Grundlagen der Werkstoffkunde 2', 'Prof.Dr. Ibach', 1, '5.0.08', 'mündlich'),
       ('GWK2_P', 'Praktikum Grundlagen der Werkstoffkunde 2', 'Prof.Dr. Ibach', 2, '1.0.07 WEK', 'P/2 uW'),
       ('IM', 'Informationsmanagement', 'Prof.Dr. Kruse', 5, '2.1.07 WI', 'mündlich'),
       ('INA1', 'Internetanwendungen', 'Prof.Dr. Schulten', 4, '3.1.03 SWT2', 'ab 8.5'),
       ('INF', 'Informatik', 'Prof.Dr. Guddat', 2, 'HS4', 'V'),
       ('INF2', 'Grundlagen der Informatik und Programmierung 2', 'Prof. Dr. Vierjahn', 2, '3.1.02 SWT1',
        'P/4 Gr. B + Dual '),
       ('INF_P', 'Praktikum Informatik für Wirtschaftsingenieurwesen', 'Prof.Dr. Guddat', 2, '1.1.10 ET', 'P/2'),
       ('IR', 'Internes Rechnungswesen', 'Prof. Dr. Sejdija', 2, '2.2.07 WiPool', 'Onlintests IR '),
       ('ISYS', 'Intelligente Systeme', 'Prof. Dr. Kaufmann', 5, '1.1.10 ET', 'mündlich'),
       ('IuF', 'Investition und Finanzierung', 'Prof.Dr. Erke', 4, 'HS3', 'Dual Gr. B'),
       ('KLR', 'Kosten- und Leistungsrechnung', 'Prof. Dr. Brast', 5, '5.0.12', 'mündlich'),
       ('KMR', 'Keramik und Metallwerkstoffe', 'Prof.Dr. Ibach', 2, '1.2.08 MA', 'V'),
       ('KRE', 'Kostenrechnung', 'Prof. Dr. Brast', 2, '5.0.12', 'mündlich'),
       ('MaCo', 'Marketing und Controlling', 'Prof.Dr. Richelsen, Prof. Dr. Pietschmann', 3, '1.1.09 ET',
        'IM+Winfo+Winfodual'),
       ('MAK', 'Makroökonomik', 'Prof.Dr. Erke', 3, 'HS2', 'WI A-M'),
       ('MAT2', 'Mathematik für Ingenieurwissenschaft 2', 'Prof. Dr. Kiel', 2, '1.2.11 MA', 'Ü'),
       ('MDY', 'Maschinendynamik', 'Prof.Dr. Kerstiens', 4, '1.2.12 MA', 'V '),
       ('MEL', 'Maschinenelemente', 'Prof. Dr. Seiler', 6, '1.1.08 ET', 'V'),
       ('MEL_P', 'Praktikum Maschinenelemente', 'Prof. Dr. Seiler', 6, '1.2.07 MA', 'P'),
       ('MEN', 'Englisch für Mechatronik/Maschinenbau', 'Dr. Winkelräth', 2, '1.2.09 MA', 'S, Kurs B'),
       ('MIR', 'B WPM Mikrorechner', 'Prof. Dr. Kaufmann', 3, '4.1.01 TI 1', 'V'),
       ('MOC', 'Motion Control', 'Prof. Dr. Bühren', 3, '5.1.02 MTK1', 'mündlich'),
       ('MRD', 'Maschinensicherheit, Recht, Dokumentation', 'Prof. Dr. Bühren', 2, '1.2.07 MA', 'V'),
       ('MRD_P', 'Praktikum Maschinensicherheit, Recht, Dokumentation', 'Prof. Dr. Bühren', 2, '5.1.02 MTK1', 'P'),
       ('MRS', 'Mess-, Steuerungs- und Regelungstechnik', 'Prof. Dr. Bühren', 4, '1.2.12 MA', 'V'),
       ('MSR_P', 'Praktikum Mess-, Steuerungs- und Regelungstechnik', 'Prof. Dr. Bühren', 0, '5.1.02 MTK1', 'P/2'),
       ('Numerik', 'NUM', 'Prof. Dr. Nalbach', 4, '1.1.10 ET', 'V'),
       ('OVI', 'Optics and Vision', 'Prof. Dr.-Ing. Toonen', 3, '5.0.03', 'mündlich'),
       ('PHYM', 'Physik und Modellbildung', 'Prof.Dr. Frey', 2, '2.2.05 WI', 'V'),
       ('PRE', 'Produktentwicklung', 'Prof. Dr. Wendland', 2, '1.2.09 MA', 'V'),
       ('PRE_P', 'Praktikum Produktentwicklung', 'Prof. Dr. Wendland', 2, '1.0.03 KT', 'P'),
       ('PUO', 'Personal und Organisation', 'Prof. Dr. Ettl', 1, 'HS2', 'WI, WI dual'),
       ('RC 1', 'Rechnungswesen und Controlling 1', 'Prof. Dr. Oberdörster', 4, '2.2.05 WI', 'V'),
       ('RC 2', 'Rechnungswesen und Controlling 2', 'Prof. Dr. Pietschmann', 4, '2.2.07 WiPool', 'Onlintest'),
       ('SDY', 'Strömungsdynamik', 'Prof.Dr.rer.nat. Peitzmann', 2, '1.2.08 MA', 'V'),
       ('SDY_P', 'Praktikum Strömungsdynamik', 'Prof.Dr.rer.nat. Peitzmann', 2, '6.1.01 CAx', 'P'),
       ('SFT', 'Sondergebiete der Fertigungstechnik', 'Prof.Dr. Heßing', 2, '1.2.11 MA', 'V'),
       ('SGI', 'Spezielle Gebiete Intelligenter Systeme', 'Prof.Dr. Kroesen', 3, '1.1.10 ET', 'mündlich'),
       ('SPS', 'Industrielle Steuerungen - SPS', 'Prof.Dr. Just', 2, 'HS4', 'V'),
       ('SPS_P', 'Praktikum Speicherprogrammierbare Steuerungen', 'Prof.Dr. Just', 0, '5.0.04', 'P/2 uW'),
       ('SQ WA', 'Wissenschaftliches Arbeiten und Präsentation', 'Prof.Dr. Schwark', 2, '1.2.04 ET', 'Gr. A '),
       ('SRCO', 'Spezialisierung im Rechnungswesen und Controlling', 'Prof. Dr. Sejdija', 5, '2.1.09 WI', 'mündlich'),
       ('SyOp', 'Systems Operations', 'Prof.Dr. Schulten', 2, '1.1.08 ET', 'V'),
       ('TME2', 'Technische Mechanik 2', 'Prof.Dr.rer.nat. Peitzmann', 2, '1.2.11 MA', 'Ü gW'),
       ('TME2_P', 'Praktikum Technische Mechanik 2', 'Prof.Dr.rer.nat. Peitzmann', 2, '1.0.05 PHY', 'P gW'),
       ('TME4', 'Technische Mechanik 4', 'Prof. Dr. Sauer', 1, '1.0.07 LB', 'mündlich'),
       ('UNF', 'Unternehmensführung', 'Prof. Dr. Brast', 2, '1.2.11 MA', 'V'),
       ('WM ARB', 'WM Grundlagen Aktorik und Regelungstechnik', 'Prof. Dr. Bühren', 0, '5.1.02 MTK1', 'V'),
       ('WM BRE', 'WM Biologische Rekonstruktion', 'Dr. Günther', 0, '1.0.05 SEN', 'P'),
       ('WM GAF', 'WM Grundlagen der additiven Fertigung (3-D Druck)', 'Prof. Dr. Seiler', 0, '1.2.12 MA', 'V'),
       ('WM KIP', 'WM Künstliche Intelligenz Programmierung', 'Prof. Dr. Bühren', 0, '5.1.02 MTK1', 'mündlich'),
       ('WM NFZ', 'WM Nutzfahrzeuge - Technik & Wirtschaft', 'Prof. Dr. Naber', 0, '1.2.07 MA', 'P'),
       ('WM PVK', 'WM Professionell Verkaufen', 'Prof. Dr. Wassenberg', 0, '1.2.08 MA', 'V'),
       ('WMS1', 'Wirtschaftsmathematik und Statistik 1', 'Prof.Dr. Christof', 1, 'HS1', 'BA WI+WIdual'),
       ('WMS2', 'Wirtschaftsmathematik und Statistik 2', 'Prof.Dr. Christof', 2, 'HS1', 'V'),
       ('WM SCHAD', 'WM Schadensanalyse', 'Prof.Dr. Ibach', 0, '5.0.08', 'mündlich'),
       ('WM SDS', 'WM Sondergebiete der Simulation', 'Prof.Dr. Kerstiens', 0, '5.1.03 MTK2', 'V'),
       ('WM TPM', 'WM Technisches Projektmanagement für Entwicklungsprojekte', 'Prof. Dr. Wendland', 0, '1.0.03 KT',
        'V'),
       ('WM TRE', 'WM Turbomaschinen für regenerative Energien', 'Prof. Dr. Seiler', 0, '1.2.05 ET', 'mündlich'),
       ('WM WPP', 'WM Wirtschaftspsychologie und Persönlichkeit', 'Prof. Dr. Naber', 0, '1.2.11 MA', 'P'),
       ('WPM B RA', 'WPM Rechnerarchitektur', 'Prof. Dr. Kaufmann', 4, '4.1.01 TI 1', 'V/P'),
       ('WPM EUB', 'Einzelfragen der Unternehmensbesteuerung', 'Prof. Dr. Sejdija', 5, '2.1.09 WI', 'mündlich'),
       ('WPM ITS', 'IT-Sicherheit', 'Prof.Dr. Kroesen', 4, '1.1.10 ET', 'mündlich'),
       ('WPM LA', 'WPM Laser: Grundlagen und Anwendungen', 'Prof.Dr. Frey', 5, '1.1.10 ET', 'mündlich'),
       ('WPM Projekt', 'WPM Projekt', 'Prof. Dr. Kaufmann', 4, '4.1.02 TI 2', 'Rerservierung');

--- GENERATE TEST APPOINTMENTS FOR A MONTH
DO
$$
    DECLARE
        all_course_ids      INT[];
        selected_course_ids INT[];
        num_courses         INT;
        start_day           DATE := CURRENT_DATE;
        end_day             DATE := start_day + INTERVAL '1 month';
        iterator_date       DATE;
        slot_start_time     TIME;
        slot_end_time       TIME;
        random_interval     INTERVAL;
        course_id           INT;
    BEGIN
        -- Load all course IDs into an array
        SELECT array_agg(id) INTO all_course_ids FROM courses;

        FOR iterator_date IN SELECT generate_series(start_day, end_day, '1 day'::interval)::date
            LOOP
                -- Decide randomly how many courses to schedule today, between 15 and 50
                num_courses := 15 + (random() * 36)::int;

                -- Randomly select course IDs from the array
                selected_course_ids := array(SELECT * FROM unnest(all_course_ids) ORDER BY random() LIMIT num_courses);

                FOREACH course_id IN ARRAY selected_course_ids
                    LOOP
                        -- Randomly generate start times between 8:00 and 20:00
                        random_interval := (random() * (INTERVAL '12 hours'));
                        slot_start_time := TIME '08:00:00' + random_interval;
                        slot_end_time := slot_start_time + INTERVAL '2 hour';

                        INSERT INTO timetable (start_date, start_time, end_date, end_time, course_id)
                        VALUES (iterator_date, slot_start_time, iterator_date, slot_end_time, course_id);
                    END LOOP;
            END LOOP;
    END
$$ LANGUAGE plpgsql;

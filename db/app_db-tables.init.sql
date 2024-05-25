-- CREATE OR UPDATE TABLE courses
CREATE TABLE IF NOT EXISTS courses
(
    id                SERIAL PRIMARY KEY,
    short_name        varchar(25)  NOT NULL,
    name              varchar(100) NOT NULL,
    lecturer          varchar(255) NOT NULL,
    teaching_semester integer      NOT NULL,
    room              varchar(15)  NOT NULL,
    comment           text
);

/* 
-- Add or modify columns for courses if necessary for version update
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'courses' AND column_name = 'short_name') THEN
        ALTER TABLE courses ADD COLUMN short_name varchar(25) NOT NULL;
    END IF;
    -- Repeat similar blocks for other columns if needed
END $$;
*/

-- CREATE OR UPDATE TABLE timetable
CREATE TABLE IF NOT EXISTS timetable
(
    id         SERIAL PRIMARY KEY,
    start_time time without time zone NOT NULL,
    start_date date                   NOT NULL,
    end_time   time without time zone NOT NULL,
    end_date   date                   NOT NULL,
    course_id  integer                NOT NULL REFERENCES courses (id)
);

-- CREATE OR UPDATE TABLE users
CREATE TABLE IF NOT EXISTS users
(
    id         SERIAL PRIMARY KEY,
    email      varchar(100) NOT NULL UNIQUE,
    username   varchar(100) NOT NULL UNIQUE,
    "password" varchar(64)  NOT NULL,
    isAdmin    BOOLEAN      NOT NULL DEFAULT FALSE
);

-- CREATE OR UPDATE TABLE sessions
CREATE TABLE IF NOT EXISTS sessions
(
    sid    VARCHAR      NOT NULL COLLATE "default",
    sess   JSON         NOT NULL,
    expire TIMESTAMP(6) NOT NULL,
    PRIMARY KEY (sid)
);

-- CREATE OR UPDATE TABLE courses
CREATE TABLE IF NOT EXISTS courses
(
    id                SERIAL PRIMARY KEY,
    short_name        varchar(25)  NOT NULL,
    name              varchar(100) NOT NULL,
    lecturer          varchar(255),
    teaching_semester varchar(25)  NOT NULL,
    room              varchar(15)  NOT NULL,
    extended_info     varchar(100)
);

-- CREATE OR UPDATE TABLE appointments
CREATE TABLE IF NOT EXISTS appointments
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

-- CREATE OR UPDATE TABLE media
CREATE TABLE IF NOT EXISTS media (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL UNIQUE,
  file_name TEXT NOT NULL,
  file_type TEXT NOT NULL,
  file_data BYTEA NOT NULL,
  display_option VARCHAR(10) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

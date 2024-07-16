CREATE TABLE IF NOT EXISTS locations
(
    id                 SERIAL PRIMARY KEY,
    version            integer      NOT NULL,
    name               varchar(255) NOT NULL,
    parent_location_id integer REFERENCES locations (id) ON DELETE CASCADE,
    archived           BOOLEAN      NOT NULL
);

CREATE TABLE IF NOT EXISTS courses
(
    id                         SERIAL PRIMARY KEY,
    short_name                 VARCHAR(25)   NOT NULL,
    name                       VARCHAR(100)  NOT NULL,
    lecturer                   VARCHAR(255)[],
    teaching_semester          VARCHAR(25)[] NOT NULL,
    room                       VARCHAR(32),
    location_id                INTEGER REFERENCES locations (id) ON DELETE CASCADE,
    extended_info              VARCHAR(100),
    appointment_id             BIGINT        NOT NULL,
    appointment_version        INTEGER       NOT NULL,
    physical_happening_id      BIGINT        NOT NULL,
    physical_happening_version INTEGER       NOT NULL
);

CREATE TABLE IF NOT EXISTS appointments
(
    id         SERIAL PRIMARY KEY,
    start_time TIMESTAMP without time zone NOT NULL,
    end_time   TIMESTAMP without time zone NOT NULL,
    course_id  integer                     NOT NULL REFERENCES courses (id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS users
(
    id         SERIAL PRIMARY KEY,
    email      varchar(100) NOT NULL UNIQUE,
    username   varchar(100) NOT NULL UNIQUE,
    "password" varchar(64)  NOT NULL,
    isAdmin    BOOLEAN      NOT NULL DEFAULT FALSE
);

CREATE TABLE IF NOT EXISTS sessions
(
    sid    VARCHAR      NOT NULL COLLATE "default",
    sess   JSON         NOT NULL,
    expire TIMESTAMP(6) NOT NULL,
    PRIMARY KEY (sid)
);

-- CREATE OR UPDATE TABLE media
CREATE TABLE IF NOT EXISTS media
(
    id                  SERIAL PRIMARY KEY,
    name                VARCHAR(100) NOT NULL UNIQUE,
    file_name           TEXT         NOT NULL,
    file_type           TEXT         NOT NULL,
    file_data           BYTEA        NOT NULL,
    use_global_duration BOOLEAN      NOT NULL DEFAULT FALSE,
    duration            INTEGER      NOT NULL,
    display_option      VARCHAR(10)  NOT NULL,
    created_at          TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP
);

DO
$$
    BEGIN
        IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'setting_types') THEN
            CREATE TYPE setting_types AS ENUM ('text', 'number');
        END IF;
    END
$$;

CREATE TABLE IF NOT EXISTS settings
(
    key         varchar(64) PRIMARY KEY,
    value       varchar(255)  NOT NULL,
    type        setting_types NOT NULL DEFAULT 'text',
    description varchar(255)
);

CREATE TABLE IF NOT EXISTS service_status
(
    id           SERIAL PRIMARY KEY,
    type         VARCHAR(50) NOT NULL,
    latency      INTEGER     NOT NULL,
    is_running   BOOLEAN     NOT NULL,
    error        TEXT,
    last_checked TIMESTAMPTZ NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_service_status_type ON service_status (type);
CREATE INDEX IF NOT EXISTS idx_service_status_last_checked ON service_status (last_checked);

--- Delete old entries from service_status table
CREATE OR REPLACE FUNCTION delete_old_entries() RETURNS TRIGGER AS
$$
BEGIN
    DELETE FROM service_status WHERE last_checked < NOW() - INTERVAL '1 week';
    RETURN NULL;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE TRIGGER delete_old_entries_trigger
    AFTER INSERT
    ON service_status
    FOR EACH STATEMENT
EXECUTE FUNCTION delete_old_entries();

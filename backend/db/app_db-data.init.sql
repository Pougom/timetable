--- DEFAULT ADMIN USER (admin:admin)
INSERT INTO users (email, username, password, isAdmin)
VALUES ('swt.fb5@w-hs.de', 'admin', '$2b$10$qH/LajiFoJMQA/sN41j66ezc6bx3/L0KJrT9x1WKySfw/68C2GHzG', true);

--- Default Location
INSERT INTO settings (key, value, type, description)
VALUES ('location_id', '1', 'number', 'The location id of the university'),
       ('fullscreen_interval', '10', 'number', 'The interval in seconds for the fullscreen mode'),
       ('global_media_duration', '10', 'number', 'The global default duration of media in seconds if not specified');

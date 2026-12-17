-- Run once as a MySQL administrator.
-- Replace the password below with the one you put in backend/.env (DB_PASSWORD).
CREATE DATABASE IF NOT EXISTS futile_devices
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE USER IF NOT EXISTS 'futile_app'@'localhost' IDENTIFIED BY 'change-me-database-password';

-- Access to this one database only (migrations need CREATE/ALTER/DROP on it).
GRANT ALL PRIVILEGES ON futile_devices.* TO 'futile_app'@'localhost';

-- Optional: only needed to run the automated tests.
CREATE DATABASE IF NOT EXISTS futile_devices_test
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
GRANT ALL PRIVILEGES ON futile_devices_test.* TO 'futile_app'@'localhost';

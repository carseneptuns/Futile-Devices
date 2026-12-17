-- FUTILE DEVICES — MySQL schema (import via HeidiSQL/phpMyAdmin in Laragon)
CREATE DATABASE IF NOT EXISTS futile_devices CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE futile_devices;

CREATE TABLE IF NOT EXISTS cast_members (
  id INT AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(80) NOT NULL UNIQUE,
  actor_name VARCHAR(120) NOT NULL,
  character_name VARCHAR(120) NOT NULL,
  birth_date DATE NULL,
  biography TEXT,
  character_description TEXT,
  photo_url VARCHAR(255),
  video_url VARCHAR(255),
  social_instagram VARCHAR(255),
  social_other VARCHAR(255),
  is_featured TINYINT(1) NOT NULL DEFAULT 0,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS places (
  id INT AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(80) NOT NULL UNIQUE,
  name VARCHAR(160) NOT NULL,
  short_description VARCHAR(400),
  long_description TEXT,
  photo_url VARCHAR(255),
  sort_order INT NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS postcards (
  id INT AUTO_INCREMENT PRIMARY KEY,
  sender_name VARCHAR(120) NOT NULL,
  message TEXT NOT NULL,
  postcard_date DATE NOT NULL,
  image_url VARCHAR(255) NOT NULL,
  result_url VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS notes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(160) NOT NULL DEFAULT 'Untitled',
  body TEXT,
  drawing_url VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS la_foto_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  original_url VARCHAR(255) NOT NULL,
  graded_url VARCHAR(255),
  result_url VARCHAR(255),
  caption VARCHAR(160),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

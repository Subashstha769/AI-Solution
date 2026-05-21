-- AI-Solution Database Schema
-- Designed for MySQL / MariaDB (XAMPP compatible)

CREATE DATABASE IF NOT EXISTS ai_solution;
USE ai_solution;

-- Drop tables if they exist (for clean re-initialization)
DROP TABLE IF EXISTS gallery;
DROP TABLE IF EXISTS events;
DROP TABLE IF EXISTS inquiries;
DROP TABLE IF EXISTS users;

-- 1. Users Table
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(20) DEFAULT NULL,
    role ENUM('user', 'admin') DEFAULT 'user',
    mfa_enabled TINYINT(1) DEFAULT 1,
    otp_code VARCHAR(6) DEFAULT NULL,
    otp_expires_at DATETIME DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 2. Inquiries Table
CREATE TABLE inquiries (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    company_name VARCHAR(150) NOT NULL,
    country VARCHAR(100) NOT NULL,
    job_title VARCHAR(100) NOT NULL,
    job_details TEXT NOT NULL,
    status ENUM('pending', 'in_progress', 'resolved') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 3. Events Table
CREATE TABLE events (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    description TEXT NOT NULL,
    event_date DATETIME NOT NULL,
    location VARCHAR(150) NOT NULL,
    image_url VARCHAR(255) DEFAULT NULL,
    status ENUM('upcoming', 'completed', 'cancelled') DEFAULT 'upcoming',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 4. Gallery Table
CREATE TABLE gallery (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    image_url VARCHAR(255) NOT NULL,
    category VARCHAR(50) DEFAULT 'General',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Seed default administrator account
-- Email: subashstha769@gmail.com
-- Password: Admin@123 (bcrypt hashed)
-- MFA is enabled by default. Since it is in a local environment, developers can read OTP in api/logs/otp.log
INSERT INTO users (name, email, password, phone, role, mfa_enabled) 
VALUES (
    'Sunderland Admin', 
    'subashstha769@gmail.com', 
    '$2y$10$cJDzNnMaTtFjza8i8CePieiPnkfvCGQnHgdCW0vLHX4lxaNpBF3Xm', 
    '+44 191 123 4567', 
    'admin', 
    1
);

-- Seed regular test user
-- Email: testuser@example.com
-- Password: User@123
INSERT INTO users (name, email, password, phone, role, mfa_enabled)
VALUES (
    'John Doe',
    'testuser@example.com',
    '$2y$10$Q11Jv6V1L6xM/pE8bH4tueP0YI.g1K2t60F5G4T5l8R7aTdQwHhQW', -- Bcrypt hash of User@123
    '+44 7700 900077',
    'user',
    1
);

-- Seed some sample technology events
INSERT INTO events (title, description, event_date, location, image_url, status)
VALUES 
(
    'AI & Sunderland Future Tech Conference 2026', 
    'Join AI-Solution at the Sunderland Software Centre for a groundbreaking technology event focusing on AI-powered digital employee experiences and automation trends.',
    '2026-06-15 09:30:00',
    'Sunderland Software Centre, SR1 1PB',
    'uploads/events/future_tech_2026.jpg',
    'upcoming'
),
(
    'Rapid Prototyping Workshop: Industry 4.0 Solutions',
    'An interactive session showcasing our affordable rapid prototyping software solutions for manufacturing, retail, and healthcare fields.',
    '2026-07-20 14:00:00',
    'AI-Solution HQ Innovation Lab, Sunderland',
    'uploads/events/prototyping_workshop.jpg',
    'upcoming'
),
(
    'AI-Assistant Launch and Demo',
    'A promotional showcase highlighting the launch of our next-gen conversational virtual assistant, illustrating massive reductions in customer response delay.',
    '2026-05-10 10:00:00',
    'Virtual Live Event',
    'uploads/events/ai_assistant_launch.jpg',
    'completed'
);

-- Seed some initial gallery images
INSERT INTO gallery (title, image_url, category)
VALUES
('Sunderland Tech HQ Office Space', 'uploads/gallery/office_hq.jpg', 'Office'),
('Team Collaborating on Prototyping Board', 'uploads/gallery/collaboration.jpg', 'Team'),
('AI Virtual Assistant Dashboard Demo', 'uploads/gallery/virtual_assistant_demo.jpg', 'Software'),
('Technology Conference Stage Keynote', 'uploads/gallery/tech_conference.jpg', 'Events'),
('UI Mockup for HealthCare Prototyping', 'uploads/gallery/healthcare_prototype.jpg', 'Software'),
('Networking Session at Future Tech Conference', 'uploads/gallery/networking.jpg', 'Events');

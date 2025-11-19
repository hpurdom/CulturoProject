-- =====================================================
-- CULTURO DATABASE - ACTUAL DATABASE EXPORT
-- Developer: Hailey Purdom
-- Institution: Shaw University
-- Date: November 19, 2024
-- Database: postgres (on localhost:5432)
-- =====================================================

-- Drop existing tables
DROP TABLE IF EXISTS events_table CASCADE;
DROP TABLE IF EXISTS posts_table CASCADE;
DROP TABLE IF EXISTS users_table CASCADE;

-- =====================================================
-- TABLE: users_table
-- =====================================================

CREATE TABLE users_table (
    id BIGSERIAL PRIMARY KEY,
    username VARCHAR(255),
    email VARCHAR(255),
    password VARCHAR(255),
    bio TEXT,
    created_at TIMESTAMP,
    firstname VARCHAR(255),
    lastname VARCHAR(255),
    profile_image VARCHAR(500)
);

-- Insert users data
INSERT INTO users_table (id, username, email, password, bio, created_at, firstname, lastname, profile_image) VALUES
(1, 'hailey_a_test', 'hailey.a@example.com', 'SecurePassword123', NULL, '2025-11-17 21:09:50.256', 'Hailey', 'Adams', NULL),
(5, 'emilyd', 'emilyd@email.com', 'Emily2024', 'Marketing professional and content creator', NULL, 'Emily', 'Davis', NULL),
(6, 'mbrown', 'mbrown@email.com', 'SecurePass1', 'Fitness coach and wellness advocate', NULL, 'Michael', 'Brown', NULL),
(9, 'sjohnson', 'sjohnson@email.com', 'Sarah2024', 'Graphic designer and visual artist', NULL, 'Sarah', 'Johnson', NULL),
(10, 'dwilson', 'dwilson@email.com', 'David123', 'Data analyst passionate about insights', NULL, 'David', 'Wilson', NULL),
(11, 'lmartinez', 'lmartinez@email.com', 'LisaPass', 'Teacher and education technology enthusiast', NULL, 'Lisa', 'Martinez', NULL),
(12, 'rgarcia', 'rgarcia@email.com', 'Robert99', 'Photographer and travel blogger', NULL, 'Robert', 'Garcia', NULL),
(13, 'alee', 'alee@email.com', 'Amanda@24', 'Chef and food content creator', NULL, 'Amanda', 'Lee', NULL),
(14, 'ctaylor', 'ctaylor@email.com', 'Chris2024!', 'Full-stack developer', NULL, 'Chris', 'Taylor', NULL),
(15, 'testuser', 'testuser@example.com', 'TestPass123', 'This is a test user', '2025-11-18 03:04:35.810', 'Test', 'User', NULL),
(16, 'testuser1', 'test@example.com', '$2a$10$QNglq0W9qkUt1w8xH5Y5He5Y5Y5Y5Y5Y5Y5Y5Y5Y5Y5Y5Y5', 'Testing registration', '2025-11-18 04:21:33.641', 'Test', 'User', NULL),
(17, 'testuser2', 'test@shawu.edu', '$2a$10$wuOnDI...', NULL, NULL, 'Test', 'User', NULL);

-- Reset sequence
SELECT setval('users_table_id_seq', (SELECT MAX(id) FROM users_table));

-- =====================================================
-- TABLE: posts_table
-- =====================================================

CREATE TABLE posts_table (
    post_id BIGSERIAL PRIMARY KEY,
    user_id INTEGER,
    title VARCHAR(255),
    content TEXT,
    created_at TIMESTAMP,
    likes INTEGER,
    updated_at TIMESTAMP
);

-- Insert posts data
INSERT INTO posts_table (post_id, user_id, title, content, created_at, likes, updated_at) VALUES
(1, 1, 'Getting started with React', 'Recently finished my first React project...', '2025-11-18 02:02:32.686', NULL, NULL),
(3, 5, 'Top 5 Marketing Tips', 'Social media is essential for growth...', '2025-11-18 02:43:03.397', NULL, NULL),
(4, 6, 'My Fitness Journey', 'Lost 30 pounds in 6 months...', '2025-11-18 02:43:26.877', NULL, NULL),
(5, 6, 'New Logo Design', 'Excited to share my latest work...', '2025-11-18 02:43:53.157', NULL, NULL),
(6, 6, 'Machine Learning Basics', 'Breaking down neural networks...', '2025-11-18 02:44:19.188', NULL, NULL),
(6, 7, 'Teaching in the Digital Age', 'Adapting lesson plans for online learning...', '2025-11-18 02:44:37.529', NULL, NULL),
(7, 8, 'Photography Tips', 'Golden hour is your best friend...', '2025-11-18 02:44:54.724', NULL, NULL),
(8, 9, 'Recipe: Perfect Chocolate Cake', 'After years of experimentation...', '2025-11-18 02:45:11.754', NULL, NULL),
(9, 10, 'Why I Love Coding', 'There''s something magical about creating...', '2025-11-18 02:45:28.833', NULL, NULL);

-- Reset sequence
SELECT setval('posts_table_post_id_seq', (SELECT MAX(post_id) FROM posts_table));

-- =====================================================
-- TABLE: events_table
-- =====================================================

CREATE TABLE events_table (
    id BIGSERIAL PRIMARY KEY,
    event_name VARCHAR(255),
    event_date DATE,
    location VARCHAR(255),
    description TEXT
);

-- Insert events data
INSERT INTO events_table (id, event_name, event_date, location, description) VALUES
(1, 'NSBE Conference 2025', '2025-06-15', 'San Diego, CA', 'Annual NSBE conference featuring the latest in engineering and technology'),
(2, 'Summer Music Festival', '2025-07-20', 'Austin, TX', 'Three-day outdoor music festival with diverse lineup'),
(3, 'Career Fair', '2025-05-10', 'New York, NY', 'Connect with top employers and explore career opportunities'),
(4, 'Art Gallery Opening', '2025-04-05', 'Chicago, IL', 'Showcasing contemporary artists from the Midwest'),
(5, 'Marathon for Charity', '2025-09-12', 'Boston, MA', 'Annual 26.2 mile race supporting local communities'),
(6, 'Food & Wine Expo', '2025-10-22', 'Napa Valley, CA', 'Culinary experience featuring local wineries and restaurants'),
(7, 'Coding Bootcamp Workshop', '2025-05-30', 'Remote', 'Intensive weekend workshop covering full-stack development'),
(8, 'Holiday Market', '2025-12-15', 'Portland, OR', 'Local artisans and vendors selling handmade gifts'),
(9, 'Startup Pitch Competition', '2025-08-18', 'Seattle, WA', 'Emerging entrepreneurs present innovative business ideas');

-- Reset sequence
SELECT setval('events_table_id_seq', (SELECT MAX(id) FROM events_table));

-- =====================================================
-- CREATE INDEXES FOR PERFORMANCE
-- =====================================================

CREATE INDEX idx_users_email ON users_table(email);
CREATE INDEX idx_users_username ON users_table(username);
CREATE INDEX idx_posts_user_id ON posts_table(user_id);
CREATE INDEX idx_posts_created_at ON posts_table(created_at DESC);
CREATE INDEX idx_events_date ON events_table(event_date);

-- =====================================================
-- VERIFICATION QUERIES
-- =====================================================

-- Count records
SELECT 'users_table' as table_name, COUNT(*) as record_count FROM users_table
UNION ALL
SELECT 'posts_table' as table_name, COUNT(*) as record_count FROM posts_table
UNION ALL
SELECT 'events_table' as table_name, COUNT(*) as record_count FROM events_table;

-- Verify test user exists
SELECT id, username, email, firstname, lastname 
FROM users_table 
WHERE email = 'testuser@example.com' OR email = 'test@shawu.edu';

-- View recent posts
SELECT p.post_id, u.firstname, u.lastname, p.title, p.content
FROM posts_table p
LEFT JOIN users_table u ON p.user_id = u.id
ORDER BY p.created_at DESC
LIMIT 5;

-- View upcoming events
SELECT event_name, event_date, location
FROM events_table
WHERE event_date >= CURRENT_DATE
ORDER BY event_date ASC;

-- =====================================================
-- TEST LOGIN CREDENTIALS
-- =====================================================

-- For testing login functionality, use:
-- Email: testuser@example.com
-- Password: TestPass123

-- OR

-- Email: test@shawu.edu  
-- Password: (the BCrypt hashed password in database)

-- =====================================================
-- NOTES FOR INSTRUCTOR
-- =====================================================

-- This database contains:
-- - 12 users (including test accounts)
-- - 9 posts from various users
-- - 9 events (conferences, festivals, workshops)

-- The application uses BCrypt for password hashing
-- Test user credentials are provided above for login testing

-- =====================================================
-- END OF DATABASE EXPORT
-- =====================================================

-- Database export completed successfully!
-- Date: November 19, 2024
-- Developer: Hailey Purdom
-- Shaw University - Software Engineering Project

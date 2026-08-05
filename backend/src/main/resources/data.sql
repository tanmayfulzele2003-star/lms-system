-- Sample Data for LMS
-- Passwords are BCrypt encoded. All passwords = "password123"
-- Run this after the application starts for the first time

-- Admin user
INSERT INTO users (full_name, email, password, role, created_date) VALUES
('Admin User', 'admin@lms.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'ADMIN', NOW());

-- Instructor users
INSERT INTO users (full_name, email, password, role, created_date) VALUES
('Rahul Sharma', 'rahul@lms.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'INSTRUCTOR', NOW()),
('Priya Patel', 'priya@lms.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'INSTRUCTOR', NOW());

-- Student users
INSERT INTO users (full_name, email, password, role, created_date) VALUES
('Amit Kumar', 'amit@lms.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'STUDENT', NOW()),
('Sneha Reddy', 'sneha@lms.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'STUDENT', NOW());

-- Sample courses (instructor_id = 2 for Rahul, 3 for Priya)
INSERT INTO courses (course_title, description, instructor_id, category, status, created_date) VALUES
('Java Full Stack Development', 'Complete Java development course covering Spring Boot, React, and MySQL', 2, 'Programming', 'APPROVED', NOW()),
('Python for Data Science', 'Learn Python with NumPy, Pandas, and Machine Learning basics', 2, 'Data Science', 'APPROVED', NOW()),
('Web Development Bootcamp', 'HTML, CSS, JavaScript, and React from beginner to advanced', 3, 'Web Development', 'APPROVED', NOW()),
('Cloud Computing with AWS', 'Introduction to AWS services and cloud architecture', 3, 'Cloud', 'PENDING', NOW());

-- Sample lessons for Java Full Stack course (course_id = 1)
INSERT INTO lessons (lesson_title, description, lesson_order, course_id) VALUES
('Introduction to Java', 'Getting started with Java programming language', 1, 1),
('OOP Concepts', 'Object Oriented Programming in Java', 2, 1),
('Spring Boot Basics', 'Setting up a Spring Boot project', 3, 1),
('REST API Development', 'Building RESTful APIs with Spring Boot', 4, 1);

-- Sample lessons for Python course (course_id = 2)
INSERT INTO lessons (lesson_title, description, lesson_order, course_id) VALUES
('Python Basics', 'Variables, data types, and control flow', 1, 2),
('NumPy Introduction', 'Working with NumPy arrays', 2, 2),
('Pandas DataFrames', 'Data manipulation with Pandas', 3, 2);

-- Sample enrollments
INSERT INTO enrollments (student_id, course_id, enrollment_date, progress_percentage) VALUES
(4, 1, NOW(), 45.0),
(4, 2, NOW(), 20.0),
(5, 1, NOW(), 60.0),
(5, 3, NOW(), 10.0);

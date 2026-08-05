package com.lms.config;

import com.lms.model.*;
import com.lms.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private CourseRepository courseRepository;

    @Autowired
    private LessonRepository lessonRepository;

    @Autowired
    private EnrollmentRepository enrollmentRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        if (userRepository.count() > 0) {
            return; // data already exists
        }

        String encodedPassword = passwordEncoder.encode("password123");

        // Create users
        User admin = new User();
        admin.setFullName("Admin User");
        admin.setEmail("admin@lms.com");
        admin.setPassword(encodedPassword);
        admin.setRole(Role.ADMIN);
        admin = userRepository.save(admin);

        User rahul = new User();
        rahul.setFullName("Rahul Sharma");
        rahul.setEmail("rahul@lms.com");
        rahul.setPassword(encodedPassword);
        rahul.setRole(Role.INSTRUCTOR);
        rahul = userRepository.save(rahul);

        User priya = new User();
        priya.setFullName("Priya Patel");
        priya.setEmail("priya@lms.com");
        priya.setPassword(encodedPassword);
        priya.setRole(Role.INSTRUCTOR);
        priya = userRepository.save(priya);

        User amit = new User();
        amit.setFullName("Amit Kumar");
        amit.setEmail("amit@lms.com");
        amit.setPassword(encodedPassword);
        amit.setRole(Role.STUDENT);
        amit = userRepository.save(amit);

        User sneha = new User();
        sneha.setFullName("Sneha Reddy");
        sneha.setEmail("sneha@lms.com");
        sneha.setPassword(encodedPassword);
        sneha.setRole(Role.STUDENT);
        sneha = userRepository.save(sneha);

        // Create courses
        Course java = new Course();
        java.setCourseTitle("Java Full Stack Development");
        java.setDescription("Complete Java development course covering Spring Boot, React, and MySQL");
        java.setInstructor(rahul);
        java.setCategory("Programming");
        java.setStatus(CourseStatus.APPROVED);
        java = courseRepository.save(java);

        Course python = new Course();
        python.setCourseTitle("Python for Data Science");
        python.setDescription("Learn Python with NumPy, Pandas, and Machine Learning basics");
        python.setInstructor(rahul);
        python.setCategory("Data Science");
        python.setStatus(CourseStatus.APPROVED);
        python = courseRepository.save(python);

        Course web = new Course();
        web.setCourseTitle("Web Development Bootcamp");
        web.setDescription("HTML, CSS, JavaScript, and React from beginner to advanced");
        web.setInstructor(priya);
        web.setCategory("Web Development");
        web.setStatus(CourseStatus.APPROVED);
        web = courseRepository.save(web);

        Course cloud = new Course();
        cloud.setCourseTitle("Cloud Computing with AWS");
        cloud.setDescription("Introduction to AWS services and cloud architecture");
        cloud.setInstructor(priya);
        cloud.setCategory("Cloud");
        cloud.setStatus(CourseStatus.PENDING);
        cloud = courseRepository.save(cloud);

        // Lessons for Java course
        createLesson("Introduction to Java", "Getting started with Java programming", 1, java);
        createLesson("OOP Concepts", "Object Oriented Programming in Java", 2, java);
        createLesson("Spring Boot Basics", "Setting up a Spring Boot project", 3, java);
        createLesson("REST API Development", "Building RESTful APIs with Spring Boot", 4, java);

        // Lessons for Python course
        createLesson("Python Basics", "Variables, data types, and control flow", 1, python);
        createLesson("NumPy Introduction", "Working with NumPy arrays", 2, python);
        createLesson("Pandas DataFrames", "Data manipulation with Pandas", 3, python);

        // Enrollments
        Enrollment e1 = new Enrollment();
        e1.setStudent(amit);
        e1.setCourse(java);
        e1.setProgressPercentage(45.0);
        enrollmentRepository.save(e1);

        Enrollment e2 = new Enrollment();
        e2.setStudent(amit);
        e2.setCourse(python);
        e2.setProgressPercentage(20.0);
        enrollmentRepository.save(e2);

        Enrollment e3 = new Enrollment();
        e3.setStudent(sneha);
        e3.setCourse(java);
        e3.setProgressPercentage(60.0);
        enrollmentRepository.save(e3);

        Enrollment e4 = new Enrollment();
        e4.setStudent(sneha);
        e4.setCourse(web);
        e4.setProgressPercentage(10.0);
        enrollmentRepository.save(e4);

        System.out.println("Sample data loaded successfully!");
    }

    private void createLesson(String title, String description, int order, Course course) {
        Lesson lesson = new Lesson();
        lesson.setLessonTitle(title);
        lesson.setDescription(description);
        lesson.setLessonOrder(order);
        lesson.setCourse(course);
        lessonRepository.save(lesson);
    }
}

package com.lms.repository;

import com.lms.model.Course;
import com.lms.model.CourseStatus;
import com.lms.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface CourseRepository extends JpaRepository<Course, Long> {
    List<Course> findByInstructor(User instructor);
    List<Course> findByStatus(CourseStatus status);
    List<Course> findByStatusAndCategoryContainingIgnoreCase(CourseStatus status, String category);
    List<Course> findByStatusAndCourseTitleContainingIgnoreCase(CourseStatus status, String title);
    long countByInstructor(User instructor);
}

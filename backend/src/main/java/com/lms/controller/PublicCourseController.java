package com.lms.controller;

import com.lms.model.Course;
import com.lms.model.Lesson;
import com.lms.service.CourseService;
import com.lms.service.LessonService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/courses/public")
public class PublicCourseController {

    @Autowired
    private CourseService courseService;

    @Autowired
    private LessonService lessonService;

    @GetMapping
    public ResponseEntity<List<Course>> getApprovedCourses() {
        return ResponseEntity.ok(courseService.getApprovedCourses());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Course> getCourseById(@PathVariable Long id) {
        return ResponseEntity.ok(courseService.getCourseById(id));
    }

    @GetMapping("/{id}/lessons")
    public ResponseEntity<List<Lesson>> getCourseLessons(@PathVariable Long id) {
        return ResponseEntity.ok(lessonService.getLessonsByCourse(id));
    }
}

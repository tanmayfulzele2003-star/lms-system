package com.lms.controller;

import com.lms.model.Course;
import com.lms.model.Enrollment;
import com.lms.model.Lesson;
import com.lms.service.CourseService;
import com.lms.service.EnrollmentService;
import com.lms.service.LessonService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/student")
public class StudentController {

    @Autowired
    private CourseService courseService;

    @Autowired
    private EnrollmentService enrollmentService;

    @Autowired
    private LessonService lessonService;

    @PostMapping("/enroll/{courseId}")
    public ResponseEntity<Enrollment> enroll(@PathVariable Long courseId, Authentication authentication) {
        Enrollment enrollment = enrollmentService.enrollStudent(authentication.getName(), courseId);
        return ResponseEntity.ok(enrollment);
    }

    @GetMapping("/enrollments")
    public ResponseEntity<List<Enrollment>> getMyEnrollments(Authentication authentication) {
        return ResponseEntity.ok(enrollmentService.getStudentEnrollments(authentication.getName()));
    }

    @PutMapping("/enrollments/{id}/progress")
    public ResponseEntity<Enrollment> updateProgress(@PathVariable Long id,
                                                      @RequestBody Map<String, Double> body) {
        Double progress = body.get("progress");
        return ResponseEntity.ok(enrollmentService.updateProgress(id, progress));
    }

    @GetMapping("/courses/{id}/lessons")
    public ResponseEntity<List<Lesson>> getCourseLessons(@PathVariable Long id) {
        return ResponseEntity.ok(lessonService.getLessonsByCourse(id));
    }

    @GetMapping("/dashboard")
    public ResponseEntity<Map<String, Object>> getDashboard(Authentication authentication) {
        Map<String, Object> dashboard = new HashMap<>();
        List<Enrollment> enrollments = enrollmentService.getStudentEnrollments(authentication.getName());

        dashboard.put("enrolledCourses", enrollments.size());
        dashboard.put("enrollments", enrollments);

        return ResponseEntity.ok(dashboard);
    }
}

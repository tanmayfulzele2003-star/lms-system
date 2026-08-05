package com.lms.controller;

import com.lms.dto.CourseRequest;
import com.lms.dto.LessonRequest;
import com.lms.model.Course;
import com.lms.model.Enrollment;
import com.lms.model.Lesson;
import com.lms.service.CourseService;
import com.lms.service.EnrollmentService;
import com.lms.service.FileStorageService;
import com.lms.service.LessonService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/instructor")
public class InstructorController {

    @Autowired
    private CourseService courseService;

    @Autowired
    private LessonService lessonService;

    @Autowired
    private EnrollmentService enrollmentService;

    @Autowired
    private FileStorageService fileStorageService;

    @PostMapping("/courses")
    public ResponseEntity<Course> createCourse(@Valid @RequestBody CourseRequest request,
                                                Authentication authentication) {
        Course course = courseService.createCourse(request, authentication.getName());
        return ResponseEntity.ok(course);
    }

    @PutMapping("/courses/{id}")
    public ResponseEntity<Course> updateCourse(@PathVariable Long id,
                                                @Valid @RequestBody CourseRequest request,
                                                Authentication authentication) {
        Course course = courseService.updateCourse(id, request, authentication.getName());
        return ResponseEntity.ok(course);
    }

    @DeleteMapping("/courses/{id}")
    public ResponseEntity<String> deleteCourse(@PathVariable Long id, Authentication authentication) {
        courseService.deleteCourse(id, authentication.getName());
        return ResponseEntity.ok("Course deleted");
    }

    @GetMapping("/courses")
    public ResponseEntity<List<Course>> getMyCourses(Authentication authentication) {
        return ResponseEntity.ok(courseService.getInstructorCourses(authentication.getName()));
    }

    @GetMapping("/courses/{id}/students")
    public ResponseEntity<List<Enrollment>> getEnrolledStudents(@PathVariable Long id) {
        return ResponseEntity.ok(enrollmentService.getCourseEnrollments(id));
    }

    // Lesson endpoints
    @PostMapping("/courses/{courseId}/lessons")
    public ResponseEntity<Lesson> addLesson(@PathVariable Long courseId,
                                             @Valid @RequestBody LessonRequest request) {
        return ResponseEntity.ok(lessonService.addLesson(courseId, request));
    }

    @PutMapping("/lessons/{id}")
    public ResponseEntity<Lesson> updateLesson(@PathVariable Long id,
                                                @Valid @RequestBody LessonRequest request) {
        return ResponseEntity.ok(lessonService.updateLesson(id, request));
    }

    @DeleteMapping("/lessons/{id}")
    public ResponseEntity<String> deleteLesson(@PathVariable Long id) {
        lessonService.deleteLesson(id);
        return ResponseEntity.ok("Lesson deleted");
    }

    @GetMapping("/courses/{courseId}/lessons")
    public ResponseEntity<List<Lesson>> getCourseLessons(@PathVariable Long courseId) {
        return ResponseEntity.ok(lessonService.getLessonsByCourse(courseId));
    }

    // File upload
    @PostMapping("/upload")
    public ResponseEntity<Map<String, String>> uploadFile(@RequestParam("file") MultipartFile file) {
        String fileUrl = fileStorageService.storeFile(file);
        Map<String, String> response = new HashMap<>();
        response.put("url", fileUrl);
        return ResponseEntity.ok(response);
    }

    @PostMapping("/lessons/{id}/media")
    public ResponseEntity<Lesson> uploadLessonMedia(@PathVariable Long id,
                                                     @RequestParam("file") MultipartFile file) {
        String fileUrl = fileStorageService.storeFile(file);
        Lesson lesson = lessonService.setMediaUrl(id, fileUrl);
        return ResponseEntity.ok(lesson);
    }

    @GetMapping("/dashboard")
    public ResponseEntity<Map<String, Object>> getDashboard(Authentication authentication) {
        Map<String, Object> dashboard = new HashMap<>();
        String email = authentication.getName();

        dashboard.put("totalCourses", courseService.getInstructorCourseCount(email));
        dashboard.put("courses", courseService.getInstructorCourses(email));

        return ResponseEntity.ok(dashboard);
    }
}

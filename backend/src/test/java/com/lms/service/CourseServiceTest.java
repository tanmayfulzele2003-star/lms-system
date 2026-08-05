package com.lms.service;

import com.lms.dto.CourseRequest;
import com.lms.model.Course;
import com.lms.model.CourseStatus;
import com.lms.model.Role;
import com.lms.model.User;
import com.lms.repository.CourseRepository;
import com.lms.repository.UserRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class CourseServiceTest {

    @Mock
    private CourseRepository courseRepository;

    @Mock
    private UserRepository userRepository;

    @InjectMocks
    private CourseService courseService;

    private User instructor;
    private CourseRequest courseRequest;

    @BeforeEach
    void setUp() {
        instructor = new User();
        instructor.setId(1L);
        instructor.setFullName("John Instructor");
        instructor.setEmail("instructor@example.com");
        instructor.setRole(Role.INSTRUCTOR);

        courseRequest = new CourseRequest();
        courseRequest.setCourseTitle("Java Basics");
        courseRequest.setDescription("Learn Java from scratch");
        courseRequest.setCategory("Programming");
    }

    @Test
    void createCourse_Success() {
        when(userRepository.findByEmail("instructor@example.com")).thenReturn(Optional.of(instructor));
        when(courseRepository.save(any(Course.class))).thenAnswer(i -> {
            Course c = i.getArgument(0);
            c.setId(1L);
            return c;
        });

        Course result = courseService.createCourse(courseRequest, "instructor@example.com");

        assertNotNull(result);
        assertEquals("Java Basics", result.getCourseTitle());
        assertEquals(CourseStatus.PENDING, result.getStatus());
        verify(courseRepository, times(1)).save(any(Course.class));
    }

    @Test
    void approveCourse_Success() {
        Course course = new Course();
        course.setId(1L);
        course.setStatus(CourseStatus.PENDING);

        when(courseRepository.findById(1L)).thenReturn(Optional.of(course));
        when(courseRepository.save(any(Course.class))).thenAnswer(i -> i.getArgument(0));

        Course result = courseService.approveCourse(1L);

        assertEquals(CourseStatus.APPROVED, result.getStatus());
    }

    @Test
    void deleteCourse_NotOwner() {
        Course course = new Course();
        course.setId(1L);
        course.setInstructor(instructor);

        when(courseRepository.findById(1L)).thenReturn(Optional.of(course));

        assertThrows(RuntimeException.class,
                () -> courseService.deleteCourse(1L, "other@example.com"));
    }
}

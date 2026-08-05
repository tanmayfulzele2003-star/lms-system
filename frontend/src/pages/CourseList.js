import React, { useState, useEffect } from 'react';
import courseService from '../services/courseService';
import CourseCard from '../components/CourseCard';
import enrollmentService from '../services/enrollmentService';
import authService from '../services/authService';
import { toast } from 'react-toastify';

function CourseList() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = authService.getCurrentUser();

  useEffect(() => {
    loadCourses();
  }, []);

  const loadCourses = async () => {
    try {
      const data = await courseService.getPublicCourses();
      setCourses(data);
    } catch (error) {
      toast.error('Failed to load courses');
    }
    setLoading(false);
  };

  const handleEnroll = async (courseId) => {
    if (!user) {
      toast.info('Please login to enroll');
      return;
    }
    try {
      await enrollmentService.enroll(courseId);
      toast.success('Enrolled successfully!');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Enrollment failed');
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="text-center text-muted">Loading courses...</div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-primary">Courses</h1>
        <p className="text-muted text-sm mt-1">Explore and enroll in courses that interest you</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course) => (
          <CourseCard
            key={course.id}
            course={course}
            showEnroll={user && user.role === 'STUDENT'}
            onEnroll={handleEnroll}
          />
        ))}
      </div>

      {courses.length === 0 && (
        <div className="text-center py-16">
          <p className="text-muted">No courses available yet.</p>
        </div>
      )}
    </div>
  );
}

export default CourseList;

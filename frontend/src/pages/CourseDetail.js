import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import courseService from '../services/courseService';
import enrollmentService from '../services/enrollmentService';
import authService from '../services/authService';
import { toast } from 'react-toastify';

function CourseDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = authService.getCurrentUser();

  useEffect(() => {
    loadCourse();
    loadLessons();
  }, [id]);

  const loadCourse = async () => {
    try {
      const data = await courseService.getPublicCourseById(id);
      setCourse(data);
    } catch (error) {
      toast.error('Failed to load course');
    }
    setLoading(false);
  };

  const loadLessons = async () => {
    try {
      const data = await courseService.getPublicCourseLessons(id);
      setLessons(data);
    } catch (error) {
      console.log('Error loading lessons');
    }
  };

  const handleLessonClick = () => {
    if (!user) {
      toast.info('Please login to view lessons');
      return;
    }
    if (user.role !== 'STUDENT') {
      toast.info('Log in as a student to view lesson content');
      return;
    }
    navigate(`/student/courses/${id}/lessons`);
  };

  const handleEnroll = async () => {
    if (!user) {
      toast.info('Please login to enroll');
      return;
    }
    try {
      await enrollmentService.enroll(id);
      toast.success('Enrolled successfully!');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Enrollment failed');
    }
  };

  if (loading) return <div className="text-center py-12 text-muted">Loading...</div>;
  if (!course) return <div className="text-center py-12 text-muted">Course not found</div>;

  return (
    <div className="max-w-4xl mx-auto px-6 py-8">
      <div className="bg-white rounded-3xl shadow-soft overflow-hidden">
        <div className="h-52 bg-gradient-to-br from-gray-900 to-gray-800 flex items-end p-8">
          <div>
            <span className="text-xs text-gray-400 bg-white/10 px-3 py-1 rounded-full">
              {course.category}
            </span>
            <h1 className="text-3xl font-bold text-white mt-3">{course.courseTitle}</h1>
          </div>
        </div>

        <div className="p-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              {course.instructor && (
                <div>
                  <p className="text-sm text-muted">Instructor</p>
                  <p className="text-sm font-medium text-primary">{course.instructor.fullName}</p>
                </div>
              )}
            </div>
            {user && user.role === 'STUDENT' && (
              <button
                onClick={handleEnroll}
                className="bg-primary text-white px-8 py-3 rounded-xl font-medium hover:bg-secondary transition-colors"
              >
                Enroll Now
              </button>
            )}
          </div>

          <p className="text-muted leading-relaxed mb-8">{course.description}</p>

          {/* Lessons */}
          <div>
            <h2 className="text-lg font-semibold text-primary mb-4">
              Course Content · {lessons.length} lessons
            </h2>
            <div className="space-y-2">
              {lessons.map((lesson, index) => (
                <button
                  key={lesson.id}
                  type="button"
                  onClick={handleLessonClick}
                  className="w-full flex items-center gap-4 p-4 bg-light rounded-xl text-left hover:bg-light/70 transition-colors cursor-pointer"
                >
                  <span className="w-8 h-8 bg-primary text-white rounded-lg flex items-center justify-center text-xs font-medium shrink-0">
                    {index + 1}
                  </span>
                  <div>
                    <p className="text-sm font-medium text-primary">{lesson.lessonTitle}</p>
                    <p className="text-xs text-muted mt-0.5">{lesson.description}</p>
                  </div>
                </button>
              ))}
              {lessons.length === 0 && (
                <p className="text-sm text-muted py-4">No lessons added yet.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CourseDetail;

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import enrollmentService from '../../services/enrollmentService';
import ProgressBar from '../../components/ProgressBar';
import Sidebar from '../../components/Sidebar';

function MyCourses() {
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);

  const sidebarLinks = [
    { path: '/student/dashboard', label: 'Dashboard' },
    { path: '/student/my-courses', label: 'My Courses' },
    { path: '/courses', label: 'Browse Courses' },
    { path: '/profile', label: 'Profile' },
  ];

  useEffect(() => {
    loadEnrollments();
  }, []);

  const loadEnrollments = async () => {
    try {
      const data = await enrollmentService.getMyEnrollments();
      setEnrollments(data);
    } catch (error) {
      console.log('Error loading enrollments');
    }
    setLoading(false);
  };

  if (loading) return <div className="text-center py-12 text-muted">Loading...</div>;

  return (
    <div className="max-w-7xl mx-auto px-6 py-8 flex gap-8">
      <Sidebar links={sidebarLinks} />
      <div className="flex-1">
        <h1 className="text-2xl font-bold text-primary mb-6">My Courses</h1>

        {enrollments.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {enrollments.map((enrollment) => (
              <div key={enrollment.id} className="bg-white rounded-2xl shadow-soft p-6 hover:shadow-hover transition-all">
                <h3 className="font-semibold text-primary mb-1">{enrollment.course.courseTitle}</h3>
                <p className="text-muted text-sm mb-4 line-clamp-2">{enrollment.course.description}</p>
                <span className="text-xs text-muted bg-light px-2 py-1 rounded-lg">
                  {enrollment.course.category}
                </span>
                <div className="mt-4">
                  <ProgressBar percentage={enrollment.progressPercentage} />
                </div>
                <Link
                  to={`/student/courses/${enrollment.course.id}/lessons`}
                  className="inline-block mt-4 text-sm text-primary font-medium hover:underline"
                >
                  Continue →
                </Link>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-soft p-12 text-center">
            <p className="text-muted mb-3">You haven't enrolled in any courses yet.</p>
            <Link to="/courses" className="text-sm text-primary font-medium hover:underline">Browse Courses</Link>
          </div>
        )}
      </div>
    </div>
  );
}

export default MyCourses;

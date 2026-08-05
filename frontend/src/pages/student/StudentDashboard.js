import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import enrollmentService from '../../services/enrollmentService';
import DashboardCard from '../../components/DashboardCard';
import ProgressBar from '../../components/ProgressBar';
import Sidebar from '../../components/Sidebar';

function StudentDashboard() {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);

  const sidebarLinks = [
    { path: '/student/dashboard', label: 'Dashboard' },
    { path: '/student/my-courses', label: 'My Courses' },
    { path: '/courses', label: 'Browse Courses' },
    { path: '/profile', label: 'Profile' },
  ];

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const data = await enrollmentService.getStudentDashboard();
      setDashboard(data);
    } catch (error) {
      console.log('Error loading dashboard');
    }
    setLoading(false);
  };

  if (loading) return <div className="text-center py-12 text-muted">Loading...</div>;

  const avgProgress = dashboard?.enrollments?.length > 0
    ? Math.round(dashboard.enrollments.reduce((sum, e) => sum + (e.progressPercentage || 0), 0) / dashboard.enrollments.length)
    : 0;

  return (
    <div className="max-w-7xl mx-auto px-6 py-8 flex gap-8">
      <Sidebar links={sidebarLinks} />
      <div className="flex-1">
        <h1 className="text-2xl font-bold text-primary mb-6">Dashboard</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <DashboardCard title="Enrolled Courses" value={dashboard?.enrolledCourses || 0} icon="📚" />
          <DashboardCard title="Avg Progress" value={`${avgProgress}%`} icon="📊" />
          <DashboardCard title="Completed" value={
            dashboard?.enrollments?.filter(e => e.progressPercentage >= 100).length || 0
          } icon="✓" />
        </div>

        <div className="bg-white rounded-2xl shadow-soft p-6">
          <h2 className="text-lg font-semibold text-primary mb-5">Continue Learning</h2>
          {dashboard?.enrollments?.length > 0 ? (
            <div className="space-y-4">
              {dashboard.enrollments.map((enrollment) => (
                <div key={enrollment.id} className="p-4 bg-light rounded-xl">
                  <div className="flex justify-between items-center mb-3">
                    <h3 className="font-medium text-sm text-primary">{enrollment.course.courseTitle}</h3>
                    <Link
                      to={`/student/courses/${enrollment.course.id}/lessons`}
                      className="text-xs text-muted hover:text-primary transition-colors"
                    >
                      Continue →
                    </Link>
                  </div>
                  <ProgressBar percentage={enrollment.progressPercentage} />
                </div>
              ))}
            </div>
          ) : (
            <p className="text-muted text-sm">No enrollments yet. Browse courses to get started.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default StudentDashboard;

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import courseService from '../../services/courseService';
import DashboardCard from '../../components/DashboardCard';
import Sidebar from '../../components/Sidebar';

function InstructorDashboard() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  const sidebarLinks = [
    { path: '/instructor/dashboard', label: 'Dashboard' },
    { path: '/instructor/courses', label: 'Manage Courses' },
    { path: '/profile', label: 'Profile' },
  ];

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const data = await courseService.getInstructorCourses();
      setCourses(data);
    } catch (error) {
      console.log('Error loading dashboard');
    }
    setLoading(false);
  };

  if (loading) return <div className="text-center py-12 text-muted">Loading...</div>;

  return (
    <div className="max-w-7xl mx-auto px-6 py-8 flex gap-8">
      <Sidebar links={sidebarLinks} />
      <div className="flex-1">
        <h1 className="text-2xl font-bold text-primary mb-6">Instructor Dashboard</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <DashboardCard title="Total Courses" value={courses.length} icon="📖" />
          <DashboardCard title="Approved" value={courses.filter(c => c.status === 'APPROVED').length} icon="✓" />
          <DashboardCard title="Pending" value={courses.filter(c => c.status === 'PENDING').length} icon="⏳" />
        </div>

        <div className="bg-white rounded-2xl shadow-soft p-6">
          <div className="flex justify-between items-center mb-5">
            <h2 className="text-lg font-semibold text-primary">My Courses</h2>
            <Link
              to="/instructor/courses"
              className="text-sm bg-primary text-white px-5 py-2 rounded-xl hover:bg-secondary transition-colors"
            >
              Manage
            </Link>
          </div>
          
          {courses.length > 0 ? (
            <div className="space-y-2">
              {courses.map((course) => (
                <div key={course.id} className="flex justify-between items-center p-4 bg-light rounded-xl">
                  <div>
                    <h3 className="text-sm font-medium text-primary">{course.courseTitle}</h3>
                    <span className="text-xs text-muted">{course.category}</span>
                  </div>
                  <span className={`text-xs px-3 py-1 rounded-full font-medium ${
                    course.status === 'APPROVED' ? 'bg-green-50 text-green-700' :
                    course.status === 'PENDING' ? 'bg-yellow-50 text-yellow-700' :
                    'bg-red-50 text-red-700'
                  }`}>
                    {course.status}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-muted text-sm">No courses created yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default InstructorDashboard;

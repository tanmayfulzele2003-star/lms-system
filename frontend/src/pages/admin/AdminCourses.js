import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import courseService from '../../services/courseService';
import Sidebar from '../../components/Sidebar';

function AdminCourses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  const sidebarLinks = [
    { path: '/admin/dashboard', label: 'Dashboard' },
    { path: '/admin/users', label: 'Manage Users' },
    { path: '/admin/courses', label: 'Manage Courses' },
    { path: '/profile', label: 'Profile' },
  ];

  useEffect(() => {
    loadCourses();
  }, []);

  const loadCourses = async () => {
    try {
      const data = await courseService.getAllCourses();
      setCourses(data);
    } catch (error) {
      toast.error('Failed to load courses');
    }
    setLoading(false);
  };

  const handleApprove = async (id) => {
    try {
      await courseService.approveCourse(id);
      toast.success('Course approved');
      loadCourses();
    } catch (error) {
      toast.error('Failed to approve');
    }
  };

  const handleReject = async (id) => {
    try {
      await courseService.rejectCourse(id);
      toast.success('Course rejected');
      loadCourses();
    } catch (error) {
      toast.error('Failed to reject');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this course?')) {
      try {
        await courseService.adminDeleteCourse(id);
        toast.success('Course deleted');
        loadCourses();
      } catch (error) {
        toast.error('Failed to delete');
      }
    }
  };

  if (loading) return <div className="text-center py-12 text-muted">Loading...</div>;

  return (
    <div className="max-w-7xl mx-auto px-6 py-8 flex gap-8">
      <Sidebar links={sidebarLinks} />
      <div className="flex-1">
        <h1 className="text-2xl font-bold text-primary mb-6">Courses</h1>

        <div className="bg-white rounded-2xl shadow-soft overflow-hidden">
          <div className="divide-y divide-border">
            {courses.map((course) => (
              <div key={course.id} className="flex items-center justify-between p-5 hover:bg-light/50 transition-colors">
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-medium text-primary">{course.courseTitle}</h3>
                  <p className="text-xs text-muted mt-0.5">
                    {course.instructor?.fullName} · {course.category}
                  </p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className={`text-xs px-3 py-1 rounded-full font-medium ${
                    course.status === 'APPROVED' ? 'bg-green-50 text-green-700' :
                    course.status === 'PENDING' ? 'bg-yellow-50 text-yellow-700' :
                    'bg-red-50 text-red-700'
                  }`}>
                    {course.status}
                  </span>
                  {course.status === 'PENDING' && (
                    <>
                      <button
                        onClick={() => handleApprove(course.id)}
                        className="text-xs text-green-600 hover:text-green-800 px-3 py-1.5 rounded-lg hover:bg-green-50 transition-all"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => handleReject(course.id)}
                        className="text-xs text-yellow-600 hover:text-yellow-800 px-3 py-1.5 rounded-lg hover:bg-yellow-50 transition-all"
                      >
                        Reject
                      </button>
                    </>
                  )}
                  <button
                    onClick={() => handleDelete(course.id)}
                    className="text-xs text-red-500 hover:text-red-700 px-3 py-1.5 rounded-lg hover:bg-red-50 transition-all"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
          {courses.length === 0 && (
            <p className="text-muted text-sm text-center py-10">No courses found.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminCourses;

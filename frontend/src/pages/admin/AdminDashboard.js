import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import adminService from '../../services/adminService';
import DashboardCard from '../../components/DashboardCard';
import Sidebar from '../../components/Sidebar';

function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  const sidebarLinks = [
    { path: '/admin/dashboard', label: 'Dashboard' },
    { path: '/admin/users', label: 'Manage Users' },
    { path: '/admin/courses', label: 'Manage Courses' },
    { path: '/profile', label: 'Profile' },
  ];

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const data = await adminService.getDashboard();
      setStats(data);
    } catch (error) {
      console.log('Error loading stats');
    }
    setLoading(false);
  };

  if (loading) return <div className="text-center py-12 text-muted">Loading...</div>;

  return (
    <div className="max-w-7xl mx-auto px-6 py-8 flex gap-8">
      <Sidebar links={sidebarLinks} />
      <div className="flex-1">
        <h1 className="text-2xl font-bold text-primary mb-6">Admin Dashboard</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <DashboardCard title="Users" value={stats?.totalUsers || 0} icon="👥" />
          <DashboardCard title="Courses" value={stats?.totalCourses || 0} icon="📖" />
          <DashboardCard title="Enrollments" value={stats?.totalEnrollments || 0} icon="📊" />
          <DashboardCard title="Pending" value={stats?.pendingCourses || 0} icon="⏳" />
        </div>

        <div className="bg-white rounded-2xl shadow-soft p-6">
          <h2 className="text-lg font-semibold text-primary mb-5">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link to="/admin/users" className="p-5 bg-light rounded-xl hover:bg-gray-100 transition-colors text-center">
              <p className="font-medium text-sm text-primary">Manage Users</p>
              <p className="text-xs text-muted mt-1">View, delete, change roles</p>
            </Link>
            <Link to="/admin/courses" className="p-5 bg-light rounded-xl hover:bg-gray-100 transition-colors text-center">
              <p className="font-medium text-sm text-primary">Manage Courses</p>
              <p className="text-xs text-muted mt-1">Approve, reject, remove</p>
            </Link>
            <Link to="/courses" className="p-5 bg-light rounded-xl hover:bg-gray-100 transition-colors text-center">
              <p className="font-medium text-sm text-primary">Public View</p>
              <p className="text-xs text-muted mt-1">See student experience</p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;

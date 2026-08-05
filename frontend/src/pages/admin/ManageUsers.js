import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import adminService from '../../services/adminService';
import Sidebar from '../../components/Sidebar';

function ManageUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const sidebarLinks = [
    { path: '/admin/dashboard', label: 'Dashboard' },
    { path: '/admin/users', label: 'Manage Users' },
    { path: '/admin/courses', label: 'Manage Courses' },
    { path: '/profile', label: 'Profile' },
  ];

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      const data = await adminService.getAllUsers();
      setUsers(data);
    } catch (error) {
      toast.error('Failed to load users');
    }
    setLoading(false);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this user?')) {
      try {
        await adminService.deleteUser(id);
        toast.success('User deleted');
        loadUsers();
      } catch (error) {
        toast.error('Failed to delete');
      }
    }
  };

  const handleRoleChange = async (id, newRole) => {
    try {
      await adminService.changeRole(id, newRole);
      toast.success('Role updated');
      loadUsers();
    } catch (error) {
      toast.error('Failed to change role');
    }
  };

  if (loading) return <div className="text-center py-12 text-muted">Loading...</div>;

  return (
    <div className="max-w-7xl mx-auto px-6 py-8 flex gap-8">
      <Sidebar links={sidebarLinks} />
      <div className="flex-1">
        <h1 className="text-2xl font-bold text-primary mb-6">Users</h1>

        <div className="bg-white rounded-2xl shadow-soft overflow-hidden">
          <div className="grid grid-cols-12 gap-4 px-6 py-3 bg-light text-xs font-medium text-muted uppercase tracking-wide">
            <div className="col-span-1">ID</div>
            <div className="col-span-3">Name</div>
            <div className="col-span-3">Email</div>
            <div className="col-span-3">Role</div>
            <div className="col-span-2">Action</div>
          </div>
          <div className="divide-y divide-border">
            {users.map((user) => (
              <div key={user.id} className="grid grid-cols-12 gap-4 px-6 py-4 items-center hover:bg-light/50 transition-colors">
                <div className="col-span-1 text-sm text-muted">{user.id}</div>
                <div className="col-span-3 text-sm font-medium text-primary">{user.fullName}</div>
                <div className="col-span-3 text-sm text-muted">{user.email}</div>
                <div className="col-span-3">
                  <select
                    value={user.role}
                    onChange={(e) => handleRoleChange(user.id, e.target.value)}
                    className="text-xs bg-light border-0 rounded-lg px-3 py-1.5 focus:ring-2 focus:ring-primary/20"
                  >
                    <option value="STUDENT">STUDENT</option>
                    <option value="INSTRUCTOR">INSTRUCTOR</option>
                    <option value="ADMIN">ADMIN</option>
                  </select>
                </div>
                <div className="col-span-2">
                  <button
                    onClick={() => handleDelete(user.id)}
                    className="text-xs text-red-500 hover:text-red-700 px-3 py-1.5 rounded-lg hover:bg-red-50 transition-all"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
          {users.length === 0 && (
            <p className="text-muted text-sm text-center py-10">No users found.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default ManageUsers;

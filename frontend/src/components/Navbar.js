import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import authService from '../services/authService';
import ThemeToggle from './ThemeToggle';

function Navbar() {
  const navigate = useNavigate();
  const user = authService.getCurrentUser();

  const handleLogout = () => {
    authService.logout();
    navigate('/login');
  };

  const getDashboardLink = () => {
    if (!user) return '/login';
    switch (user.role) {
      case 'ADMIN': return '/admin/dashboard';
      case 'INSTRUCTOR': return '/instructor/dashboard';
      case 'STUDENT': return '/student/dashboard';
      default: return '/';
    }
  };

  return (
    <nav className="bg-white border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="text-xl font-bold tracking-tight text-primary">
            LMS
          </Link>

          <div className="flex items-center gap-6">
            <Link to="/courses" className="text-sm text-muted hover:text-primary transition-colors">
              Courses
            </Link>

            <ThemeToggle />

            {user ? (
              <>
                <Link to={getDashboardLink()} className="text-sm text-muted hover:text-primary transition-colors">
                  Dashboard
                </Link>
                <Link to="/profile" className="text-sm text-muted hover:text-primary transition-colors">
                  Profile
                </Link>
                <span className="text-xs text-muted bg-light px-3 py-1 rounded-full">
                  {user.role}
                </span>
                <button
                  onClick={handleLogout}
                  className="text-sm bg-primary text-white px-4 py-2 rounded-xl hover:bg-secondary transition-colors"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-sm text-muted hover:text-primary transition-colors">
                  Login
                </Link>
                <Link to="/register" className="text-sm bg-primary text-white px-5 py-2 rounded-xl hover:bg-secondary transition-colors">
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;

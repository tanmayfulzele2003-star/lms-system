import React from 'react';
import { Link, useLocation } from 'react-router-dom';

function Sidebar({ links }) {
  const location = useLocation();

  return (
    <div className="w-60 shrink-0">
      <div className="bg-white rounded-2xl shadow-soft p-4 sticky top-24">
        <nav className="space-y-1">
          {links.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`block px-4 py-2.5 rounded-xl text-sm transition-all ${
                location.pathname === link.path
                  ? 'bg-primary text-white font-medium'
                  : 'text-muted hover:text-primary hover:bg-light'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}

export default Sidebar;

import React from 'react';

function DashboardCard({ title, value, icon }) {
  return (
    <div className="bg-white rounded-2xl shadow-soft p-6 hover:shadow-hover transition-all duration-300">
      <div className="flex items-center justify-between mb-3">
        <span className="text-muted text-sm">{title}</span>
        {icon && <span className="text-lg">{icon}</span>}
      </div>
      <p className="text-3xl font-bold text-primary">{value}</p>
    </div>
  );
}

export default DashboardCard;

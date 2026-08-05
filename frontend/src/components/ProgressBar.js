import React from 'react';

function ProgressBar({ percentage }) {
  return (
    <div>
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-xs text-muted">Progress</span>
        <span className="text-xs font-medium text-primary">{percentage || 0}%</span>
      </div>
      <div className="w-full bg-light rounded-full h-2">
        <div
          className="bg-primary h-2 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${percentage || 0}%` }}
        ></div>
      </div>
    </div>
  );
}

export default ProgressBar;

import React from 'react';
import { Link } from 'react-router-dom';

function CourseCard({ course, showEnroll, onEnroll }) {
  return (
    <div className="bg-white rounded-2xl shadow-soft hover:shadow-hover transition-all duration-300 overflow-hidden group">
      <div className="h-36 bg-gradient-to-br from-gray-900 to-gray-700 flex items-end p-5">
        <span className="text-white text-sm font-medium opacity-80">
          {course.category}
        </span>
      </div>
      <div className="p-5">
        <h3 className="font-semibold text-primary mb-2 leading-tight">{course.courseTitle}</h3>
        <p className="text-muted text-sm mb-4 line-clamp-2 leading-relaxed">{course.description}</p>
        
        {course.instructor && (
          <p className="text-xs text-muted mb-4">
            {course.instructor.fullName}
          </p>
        )}

        <div className="flex items-center justify-between pt-3 border-t border-border">
          <Link
            to={`/courses/${course.id}`}
            className="text-sm text-primary font-medium hover:underline"
          >
            View →
          </Link>
          {showEnroll && (
            <button
              onClick={() => onEnroll(course.id)}
              className="text-sm bg-primary text-white px-4 py-1.5 rounded-xl hover:bg-secondary transition-colors"
            >
              Enroll
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default CourseCard;

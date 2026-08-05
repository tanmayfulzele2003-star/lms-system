import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import courseService from '../services/courseService';
import CourseCard from '../components/CourseCard';

function Home() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    loadCourses();
  }, []);

  const loadCourses = async () => {
    try {
      const data = await courseService.getPublicCourses();
      setCourses(data.slice(0, 6));
    } catch (error) {
      console.log('Error loading courses');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6">
      {/* Hero */}
      <div className="bg-primary rounded-3xl p-16 text-white text-center my-8">
        <h1 className="text-5xl font-bold mb-4 tracking-tight">Learn without limits</h1>
        <p className="text-lg text-gray-400 mb-8 max-w-lg mx-auto">
          Start, switch, or advance your career with courses from expert instructors.
        </p>
        <div className="flex gap-4 justify-center">
          <Link
            to="/courses"
            className="bg-white text-primary px-8 py-3 rounded-xl font-medium hover:bg-gray-100 transition-colors"
          >
            Browse Courses
          </Link>
          <Link
            to="/register"
            className="border border-gray-600 text-white px-8 py-3 rounded-xl font-medium hover:bg-white/10 transition-colors"
          >
            Get Started
          </Link>
        </div>
      </div>

      {/* Featured Courses */}
      <div className="my-12">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold text-primary">Featured Courses</h2>
          <Link to="/courses" className="text-sm text-muted hover:text-primary transition-colors">
            View all →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
        {courses.length === 0 && (
          <p className="text-muted text-center py-12">No courses available yet.</p>
        )}
      </div>

      {/* Features */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-12">
        <div className="bg-white rounded-2xl shadow-soft p-8 text-center">
          <div className="w-12 h-12 bg-light rounded-xl flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">📚</span>
          </div>
          <h3 className="font-semibold text-primary mb-2">Structured Learning</h3>
          <p className="text-muted text-sm leading-relaxed">Expert-crafted curriculum designed for real progress.</p>
        </div>
        <div className="bg-white rounded-2xl shadow-soft p-8 text-center">
          <div className="w-12 h-12 bg-light rounded-xl flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">📊</span>
          </div>
          <h3 className="font-semibold text-primary mb-2">Track Progress</h3>
          <p className="text-muted text-sm leading-relaxed">Monitor your learning journey at every step.</p>
        </div>
        <div className="bg-white rounded-2xl shadow-soft p-8 text-center">
          <div className="w-12 h-12 bg-light rounded-xl flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">🎓</span>
          </div>
          <h3 className="font-semibold text-primary mb-2">Learn Anywhere</h3>
          <p className="text-muted text-sm leading-relaxed">Access courses anytime, on any device.</p>
        </div>
      </div>
    </div>
  );
}

export default Home;

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import CourseList from './pages/CourseList';
import CourseDetail from './pages/CourseDetail';
import Profile from './pages/Profile';

import StudentDashboard from './pages/student/StudentDashboard';
import MyCourses from './pages/student/MyCourses';
import CourseLessons from './pages/student/CourseLessons';

import InstructorDashboard from './pages/instructor/InstructorDashboard';
import ManageCourses from './pages/instructor/ManageCourses';
import LessonManagement from './pages/instructor/LessonManagement';

import AdminDashboard from './pages/admin/AdminDashboard';
import ManageUsers from './pages/admin/ManageUsers';
import AdminCourses from './pages/admin/AdminCourses';

import ProtectedRoute from './components/ProtectedRoute';
import { ThemeProvider } from './context/ThemeContext';

function App() {
  return (
    <ThemeProvider>
    <Router>
      <div className="min-h-screen bg-[#fafafa] dark:bg-[#0a0a0a] transition-colors">
        <Navbar />
        <ToastContainer
          position="top-center"
          autoClose={2500}
          hideProgressBar
          newestOnTop
          closeOnClick
          toastClassName="!bg-white !text-primary !shadow-card !rounded-xl !text-sm"
        />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/courses" element={<CourseList />} />
            <Route path="/courses/:id" element={<CourseDetail />} />
            <Route path="/profile" element={
              <ProtectedRoute><Profile /></ProtectedRoute>
            } />

            <Route path="/student/dashboard" element={
              <ProtectedRoute role="STUDENT"><StudentDashboard /></ProtectedRoute>
            } />
            <Route path="/student/my-courses" element={
              <ProtectedRoute role="STUDENT"><MyCourses /></ProtectedRoute>
            } />
            <Route path="/student/courses/:id/lessons" element={
              <ProtectedRoute role="STUDENT"><CourseLessons /></ProtectedRoute>
            } />

            <Route path="/instructor/dashboard" element={
              <ProtectedRoute role="INSTRUCTOR"><InstructorDashboard /></ProtectedRoute>
            } />
            <Route path="/instructor/courses" element={
              <ProtectedRoute role="INSTRUCTOR"><ManageCourses /></ProtectedRoute>
            } />
            <Route path="/instructor/courses/:id/lessons" element={
              <ProtectedRoute role="INSTRUCTOR"><LessonManagement /></ProtectedRoute>
            } />

            <Route path="/admin/dashboard" element={
              <ProtectedRoute role="ADMIN"><AdminDashboard /></ProtectedRoute>
            } />
            <Route path="/admin/users" element={
              <ProtectedRoute role="ADMIN"><ManageUsers /></ProtectedRoute>
            } />
            <Route path="/admin/courses" element={
              <ProtectedRoute role="ADMIN"><AdminCourses /></ProtectedRoute>
            } />

            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>
      </div>
    </Router>
    </ThemeProvider>
  );
}

export default App;

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import courseService from '../../services/courseService';
import Sidebar from '../../components/Sidebar';

function ManageCourses() {
  const [courses, setCourses] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);
  const [formData, setFormData] = useState({ courseTitle: '', description: '', category: '' });
  const [loading, setLoading] = useState(true);

  const sidebarLinks = [
    { path: '/instructor/dashboard', label: 'Dashboard' },
    { path: '/instructor/courses', label: 'Manage Courses' },
    { path: '/profile', label: 'Profile' },
  ];

  useEffect(() => {
    loadCourses();
  }, []);

  const loadCourses = async () => {
    try {
      const data = await courseService.getInstructorCourses();
      setCourses(data);
    } catch (error) {
      toast.error('Failed to load courses');
    }
    setLoading(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingCourse) {
        await courseService.updateCourse(editingCourse.id, formData);
        toast.success('Course updated!');
      } else {
        await courseService.createCourse(formData);
        toast.success('Course created!');
      }
      setShowForm(false);
      setEditingCourse(null);
      setFormData({ courseTitle: '', description: '', category: '' });
      loadCourses();
    } catch (error) {
      toast.error('Operation failed');
    }
  };

  const handleEdit = (course) => {
    setEditingCourse(course);
    setFormData({ courseTitle: course.courseTitle, description: course.description, category: course.category });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this course?')) {
      try {
        await courseService.deleteCourse(id);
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
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-primary">Courses</h1>
          <button
            onClick={() => { setShowForm(!showForm); setEditingCourse(null); setFormData({ courseTitle: '', description: '', category: '' }); }}
            className="text-sm bg-primary text-white px-5 py-2.5 rounded-xl hover:bg-secondary transition-colors"
          >
            {showForm ? 'Cancel' : '+ New Course'}
          </button>
        </div>

        {showForm && (
          <div className="bg-white rounded-2xl shadow-soft p-6 mb-6">
            <h2 className="text-base font-semibold text-primary mb-4">
              {editingCourse ? 'Edit Course' : 'New Course'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-primary mb-1.5">Title</label>
                <input
                  type="text"
                  value={formData.courseTitle}
                  onChange={(e) => setFormData({ ...formData, courseTitle: e.target.value })}
                  className="w-full px-4 py-3 bg-light border-0 rounded-xl text-sm focus:ring-2 focus:ring-primary/20"
                  placeholder="Course title"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-primary mb-1.5">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-4 py-3 bg-light border-0 rounded-xl text-sm focus:ring-2 focus:ring-primary/20 resize-none"
                  rows="3"
                  placeholder="What will students learn?"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-primary mb-1.5">Category</label>
                <input
                  type="text"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-4 py-3 bg-light border-0 rounded-xl text-sm focus:ring-2 focus:ring-primary/20"
                  placeholder="e.g. Programming, Data Science"
                />
              </div>
              <button type="submit" className="bg-primary text-white px-6 py-2.5 rounded-xl text-sm font-medium hover:bg-secondary transition-colors">
                {editingCourse ? 'Save Changes' : 'Create Course'}
              </button>
            </form>
          </div>
        )}

        <div className="bg-white rounded-2xl shadow-soft overflow-hidden">
          <div className="divide-y divide-border">
            {courses.map((course) => (
              <div key={course.id} className="flex items-center justify-between p-5 hover:bg-light/50 transition-colors">
                <div className="flex-1">
                  <h3 className="text-sm font-medium text-primary">{course.courseTitle}</h3>
                  <p className="text-xs text-muted mt-0.5">{course.category}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`text-xs px-3 py-1 rounded-full font-medium ${
                    course.status === 'APPROVED' ? 'bg-green-50 text-green-700' :
                    course.status === 'PENDING' ? 'bg-yellow-50 text-yellow-700' :
                    'bg-red-50 text-red-700'
                  }`}>
                    {course.status}
                  </span>
                  <Link
                    to={`/instructor/courses/${course.id}/lessons`}
                    className="text-xs text-muted hover:text-primary px-3 py-1.5 rounded-lg hover:bg-light transition-all"
                  >
                    Lessons
                  </Link>
                  <button
                    onClick={() => handleEdit(course)}
                    className="text-xs text-muted hover:text-primary px-3 py-1.5 rounded-lg hover:bg-light transition-all"
                  >
                    Edit
                  </button>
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
            <p className="text-muted text-sm text-center py-10">No courses yet. Create your first one!</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default ManageCourses;

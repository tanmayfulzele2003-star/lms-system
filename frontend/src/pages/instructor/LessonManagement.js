import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import lessonService from '../../services/lessonService';
import Sidebar from '../../components/Sidebar';
import { SERVER_ROOT } from '../../services/api';

function LessonManagement() {
  const { id } = useParams();
  const [lessons, setLessons] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingLesson, setEditingLesson] = useState(null);
  const [formData, setFormData] = useState({ lessonTitle: '', description: '', lessonOrder: 1 });
  const [loading, setLoading] = useState(true);

  const sidebarLinks = [
    { path: '/instructor/dashboard', label: 'Dashboard' },
    { path: '/instructor/courses', label: 'Manage Courses' },
    { path: '/profile', label: 'Profile' },
  ];

  useEffect(() => {
    loadLessons();
  }, [id]);

  const loadLessons = async () => {
    try {
      const data = await lessonService.getCourseLessons(id);
      setLessons(data);
    } catch (error) {
      toast.error('Failed to load lessons');
    }
    setLoading(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingLesson) {
        await lessonService.updateLesson(editingLesson.id, formData);
        toast.success('Lesson updated!');
      } else {
        await lessonService.addLesson(id, formData);
        toast.success('Lesson added!');
      }
      setShowForm(false);
      setEditingLesson(null);
      setFormData({ lessonTitle: '', description: '', lessonOrder: lessons.length + 1 });
      loadLessons();
    } catch (error) {
      toast.error('Operation failed');
    }
  };

  const handleEdit = (lesson) => {
    setEditingLesson(lesson);
    setFormData({ lessonTitle: lesson.lessonTitle, description: lesson.description, lessonOrder: lesson.lessonOrder });
    setShowForm(true);
  };

  const handleDelete = async (lessonId) => {
    if (window.confirm('Delete this lesson?')) {
      try {
        await lessonService.deleteLesson(lessonId);
        toast.success('Lesson deleted');
        loadLessons();
      } catch (error) {
        toast.error('Failed to delete');
      }
    }
  };

  const handleMediaUpload = async (lessonId, file) => {
    try {
      await lessonService.uploadMedia(lessonId, file);
      toast.success('Media uploaded!');
      loadLessons();
    } catch (error) {
      toast.error('Upload failed');
    }
  };

  if (loading) return <div className="text-center py-12 text-muted">Loading...</div>;

  return (
    <div className="max-w-7xl mx-auto px-6 py-8 flex gap-8">
      <Sidebar links={sidebarLinks} />
      <div className="flex-1">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-primary">Lessons</h1>
          <button
            onClick={() => { setShowForm(!showForm); setEditingLesson(null); setFormData({ lessonTitle: '', description: '', lessonOrder: lessons.length + 1 }); }}
            className="text-sm bg-primary text-white px-5 py-2.5 rounded-xl hover:bg-secondary transition-colors"
          >
            {showForm ? 'Cancel' : '+ Add Lesson'}
          </button>
        </div>

        {showForm && (
          <div className="bg-white rounded-2xl shadow-soft p-6 mb-6">
            <h2 className="text-base font-semibold text-primary mb-4">
              {editingLesson ? 'Edit Lesson' : 'New Lesson'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-primary mb-1.5">Title</label>
                <input
                  type="text"
                  value={formData.lessonTitle}
                  onChange={(e) => setFormData({ ...formData, lessonTitle: e.target.value })}
                  className="w-full px-4 py-3 bg-light border-0 rounded-xl text-sm focus:ring-2 focus:ring-primary/20"
                  placeholder="Lesson title"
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
                  placeholder="What does this lesson cover?"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-primary mb-1.5">Order</label>
                <input
                  type="number"
                  value={formData.lessonOrder}
                  onChange={(e) => setFormData({ ...formData, lessonOrder: parseInt(e.target.value) })}
                  className="w-24 px-4 py-3 bg-light border-0 rounded-xl text-sm focus:ring-2 focus:ring-primary/20"
                  min="1"
                />
              </div>
              <button type="submit" className="bg-primary text-white px-6 py-2.5 rounded-xl text-sm font-medium hover:bg-secondary transition-colors">
                {editingLesson ? 'Save Changes' : 'Add Lesson'}
              </button>
            </form>
          </div>
        )}

        <div className="space-y-3">
          {lessons.map((lesson) => (
            <div key={lesson.id} className="bg-white rounded-2xl shadow-soft p-5 hover:shadow-hover transition-all">
              <div className="flex justify-between items-start">
                <div className="flex gap-4">
                  <span className="w-8 h-8 bg-light rounded-lg flex items-center justify-center text-xs font-medium text-primary shrink-0">
                    {lesson.lessonOrder}
                  </span>
                  <div>
                    <h3 className="text-sm font-medium text-primary">{lesson.lessonTitle}</h3>
                    <p className="text-xs text-muted mt-1">{lesson.description}</p>
                    {lesson.mediaUrl && (
                      <a
                        href={`${SERVER_ROOT}${lesson.mediaUrl}`}
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs text-primary hover:underline mt-2 inline-block"
                      >
                        View Media →
                      </a>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <label className="text-xs text-muted cursor-pointer px-3 py-1.5 rounded-lg hover:bg-light transition-all">
                    Upload
                    <input
                      type="file"
                      className="hidden"
                      onChange={(e) => handleMediaUpload(lesson.id, e.target.files[0])}
                    />
                  </label>
                  <button
                    onClick={() => handleEdit(lesson)}
                    className="text-xs text-muted hover:text-primary px-3 py-1.5 rounded-lg hover:bg-light transition-all"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(lesson.id)}
                    className="text-xs text-red-500 hover:text-red-700 px-3 py-1.5 rounded-lg hover:bg-red-50 transition-all"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
          {lessons.length === 0 && (
            <div className="bg-white rounded-2xl shadow-soft p-12 text-center">
              <p className="text-muted text-sm">No lessons yet. Add your first one!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default LessonManagement;

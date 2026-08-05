import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import lessonService from '../../services/lessonService';
import Sidebar from '../../components/Sidebar';
import { SERVER_ROOT } from '../../services/api';

function CourseLessons() {
  const { id } = useParams();
  const [lessons, setLessons] = useState([]);
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [loading, setLoading] = useState(true);

  const sidebarLinks = [
    { path: '/student/dashboard', label: 'Dashboard' },
    { path: '/student/my-courses', label: 'My Courses' },
    { path: '/courses', label: 'Browse Courses' },
  ];

  useEffect(() => {
    loadLessons();
  }, [id]);

  const loadLessons = async () => {
    try {
      const data = await lessonService.getStudentLessons(id);
      setLessons(data);
      if (data.length > 0) setSelectedLesson(data[0]);
    } catch (error) {
      console.log('Error loading lessons');
    }
    setLoading(false);
  };

  if (loading) return <div className="text-center py-12 text-muted">Loading...</div>;

  return (
    <div className="max-w-7xl mx-auto px-6 py-8 flex gap-8">
      <Sidebar links={sidebarLinks} />
      <div className="flex-1">
        <h1 className="text-2xl font-bold text-primary mb-6">Lessons</h1>
        <div className="flex gap-5">
          {/* Lesson sidebar */}
          <div className="w-64 shrink-0">
            <div className="bg-white rounded-2xl shadow-soft p-4 sticky top-24">
              <p className="text-xs text-muted uppercase tracking-wide mb-3 px-2">Contents</p>
              <div className="space-y-1">
                {lessons.map((lesson, index) => (
                  <button
                    key={lesson.id}
                    onClick={() => setSelectedLesson(lesson)}
                    className={`w-full text-left px-3 py-2.5 rounded-xl text-sm transition-all ${
                      selectedLesson?.id === lesson.id
                        ? 'bg-primary text-white font-medium'
                        : 'text-muted hover:text-primary hover:bg-light'
                    }`}
                  >
                    <span className="opacity-60 mr-2">{index + 1}.</span>
                    {lesson.lessonTitle}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 bg-white rounded-2xl shadow-soft p-8">
            {selectedLesson ? (
              <>
                <h2 className="text-xl font-semibold text-primary mb-2">{selectedLesson.lessonTitle}</h2>
                <p className="text-muted leading-relaxed mb-6">{selectedLesson.description}</p>
                {selectedLesson.mediaUrl && (
                  <div className="bg-light p-5 rounded-xl">
                    <p className="text-xs text-muted uppercase tracking-wide mb-2">Attachment</p>
                    <a
                      href={`${SERVER_ROOT}${selectedLesson.mediaUrl}`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm text-primary font-medium hover:underline"
                    >
                      Open Content →
                    </a>
                  </div>
                )}
              </>
            ) : (
              <p className="text-muted">Select a lesson to view content.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CourseLessons;

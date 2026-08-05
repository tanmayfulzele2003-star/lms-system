import api from './api';

const lessonService = {
  addLesson: async (courseId, lessonData) => {
    const response = await api.post(`/instructor/courses/${courseId}/lessons`, lessonData);
    return response.data;
  },

  updateLesson: async (lessonId, lessonData) => {
    const response = await api.put(`/instructor/lessons/${lessonId}`, lessonData);
    return response.data;
  },

  deleteLesson: async (lessonId) => {
    const response = await api.delete(`/instructor/lessons/${lessonId}`);
    return response.data;
  },

  getCourseLessons: async (courseId) => {
    const response = await api.get(`/instructor/courses/${courseId}/lessons`);
    return response.data;
  },

  uploadMedia: async (lessonId, file) => {
    const formData = new FormData();
    formData.append('file', file);
    const response = await api.post(`/instructor/lessons/${lessonId}/media`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
  },

  // Student view
  getStudentLessons: async (courseId) => {
    const response = await api.get(`/student/courses/${courseId}/lessons`);
    return response.data;
  }
};

export default lessonService;

import api from './api';

const courseService = {
  // Public
  getPublicCourses: async () => {
    const response = await api.get('/courses/public');
    return response.data;
  },

  getPublicCourseById: async (id) => {
    const response = await api.get(`/courses/public/${id}`);
    return response.data;
  },

  getPublicCourseLessons: async (id) => {
    const response = await api.get(`/courses/public/${id}/lessons`);
    return response.data;
  },

  // Instructor
  createCourse: async (courseData) => {
    const response = await api.post('/instructor/courses', courseData);
    return response.data;
  },

  updateCourse: async (id, courseData) => {
    const response = await api.put(`/instructor/courses/${id}`, courseData);
    return response.data;
  },

  deleteCourse: async (id) => {
    const response = await api.delete(`/instructor/courses/${id}`);
    return response.data;
  },

  getInstructorCourses: async () => {
    const response = await api.get('/instructor/courses');
    return response.data;
  },

  getCourseStudents: async (courseId) => {
    const response = await api.get(`/instructor/courses/${courseId}/students`);
    return response.data;
  },

  // Admin
  getAllCourses: async () => {
    const response = await api.get('/admin/courses');
    return response.data;
  },

  getPendingCourses: async () => {
    const response = await api.get('/admin/courses/pending');
    return response.data;
  },

  approveCourse: async (id) => {
    const response = await api.put(`/admin/courses/${id}/approve`);
    return response.data;
  },

  rejectCourse: async (id) => {
    const response = await api.put(`/admin/courses/${id}/reject`);
    return response.data;
  },

  adminDeleteCourse: async (id) => {
    const response = await api.delete(`/admin/courses/${id}`);
    return response.data;
  },

  // Upload
  uploadFile: async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    const response = await api.post('/instructor/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
  }
};

export default courseService;

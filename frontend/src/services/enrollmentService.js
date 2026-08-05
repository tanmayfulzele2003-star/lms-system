import api from './api';

const enrollmentService = {
  enroll: async (courseId) => {
    const response = await api.post(`/student/enroll/${courseId}`);
    return response.data;
  },

  getMyEnrollments: async () => {
    const response = await api.get('/student/enrollments');
    return response.data;
  },

  updateProgress: async (enrollmentId, progress) => {
    const response = await api.put(`/student/enrollments/${enrollmentId}/progress`, { progress });
    return response.data;
  },

  getStudentDashboard: async () => {
    const response = await api.get('/student/dashboard');
    return response.data;
  }
};

export default enrollmentService;

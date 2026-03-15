import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 60000,
  headers: { 'Content-Type': 'application/json' },
});

export const coursesApi = {
  generate: (topic) => api.post('/courses/generate', { topic }),
  list: () => api.get('/courses'),
  get: (id) => api.get(`/courses/${id}`),
};

export const lessonsApi = {
  get: (id) => api.get(`/lessons/${id}`),
};

export const roadmapApi = {
  generate: (goal) => api.post('/roadmap/generate', { goal }),
  get: (id) => api.get(`/roadmap/${id}`),
};

export const chatApi = {
  post: (message, lessonId, lessonContent) =>
    api.post('/chat', { message, lessonId, lessonContent }),
};

export const youtubeApi = {
  search: (q, maxResults = 3) =>
    api.get('/youtube/search', { params: { q, maxResults } }),
};

export const progressApi = {
  save: (data) => api.post('/progress', data),
  get: (userId) => api.get(`/progress/${userId}`),
};

export default api;

import apiClient from './api';

export const authService = {
  register: (data) => apiClient.post('/auth/register', data),
  login: (email, password) => apiClient.post('/auth/login', { email, password }),
  verifyEmail: (token) => apiClient.post('/auth/verify-email', { token }),
  forgotPassword: (email) => apiClient.post('/auth/forgot-password', { email }),
  resetPassword: (token, newPassword) => apiClient.post('/auth/reset-password', { token, newPassword }),
  generateAPIKey: () => apiClient.post('/auth/generate-api-key'),
};

export const userService = {
  getProfile: () => apiClient.get('/users/profile'),
  updateProfile: (data) => apiClient.put('/users/profile', data),
};

export const startupService = {
  createStartup: (data) => apiClient.post('/startups', data),
  getStartups: () => apiClient.get('/startups'),
  getStartupById: (id) => apiClient.get(`/startups/${id}`),
  updateStartup: (id, data) => apiClient.put(`/startups/${id}`, data),
};

export const businessPlanService = {
  generatePlan: (data) => apiClient.post('/business-plans/generate', data),
  getPlan: (id) => apiClient.get(`/business-plans/${id}`),
};

export const marketResearchService = {
  generateResearch: (data) => apiClient.post('/market-research/generate', data),
  getResearch: (id) => apiClient.get(`/market-research/${id}`),
};

export const competitorService = {
  addCompetitor: (data) => apiClient.post('/competitors', data),
  getCompetitors: () => apiClient.get('/competitors'),
  updateCompetitor: (id, data) => apiClient.put(`/competitors/${id}`, data),
};

export const pitchDeckService = {
  generateDeck: (data) => apiClient.post('/pitch-decks/generate', data),
  getDeck: (id) => apiClient.get(`/pitch-decks/${id}`),
};

export const financialForecastService = {
  generateForecast: (data) => apiClient.post('/financial-forecasts/generate', data),
  getForecast: (id) => apiClient.get(`/financial-forecasts/${id}`),
};

export const knowledgeBaseService = {
  uploadDocument: (formData) => apiClient.post('/knowledge-base/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  queryKB: (query) => apiClient.post('/knowledge-base/query', { query }),
};

export const taskService = {
  createTask: (data) => apiClient.post('/tasks', data),
  getTasks: () => apiClient.get('/tasks'),
  updateTask: (id, data) => apiClient.put(`/tasks/${id}`, data),
};

export const teamService = {
  inviteMember: (data) => apiClient.post('/team/invite', data),
  getMembers: () => apiClient.get('/team/members'),
};

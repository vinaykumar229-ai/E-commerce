import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({ baseURL: API_URL });

const getSessionId = () => {
  let sessionId = localStorage.getItem('sessionId');
  if (!sessionId) {
    sessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    localStorage.setItem('sessionId', sessionId);
  }
  return sessionId;
};

api.interceptors.request.use((config) => {
  const sessionId = getSessionId();
  if (!config.headers) config.headers = {};
  config.headers['x-session-id'] = sessionId;
  return config;
});

export default api;
export { API_URL };


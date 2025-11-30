import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Get or generate session ID
const getSessionId = () => {
  let sessionId = localStorage.getItem('sessionId');
  if (!sessionId) {
    sessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    localStorage.setItem('sessionId', sessionId);
  }
  return sessionId;
};

// Add session ID to requests
axios.interceptors.request.use((config) => {
  const sessionId = getSessionId();
  config.headers['x-session-id'] = sessionId;
  return config;
});

export default axios;
export { API_URL };


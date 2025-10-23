// API Configuration for Development and Production

const ENV = process.env.NODE_ENV || 'development';

const config = {
  development: {
    API_BASE_URL: 'http://localhost:8080/api/v1',
    SOCKET_URL: 'http://localhost:8080',
  },
  production: {
    API_BASE_URL: 'https://vvce-backend.onrender.com/api/v1',
    SOCKET_URL: 'https://vvce-backend.onrender.com',
  },
};

// Export the configuration based on current environment
export const API_BASE_URL = config[ENV].API_BASE_URL;
export const SOCKET_URL = config[ENV].SOCKET_URL;

// Helper function to build API endpoints
export const API_ENDPOINTS = {
  // Authentication
  LOGIN: `${API_BASE_URL}/login`,
  REGISTER: `${API_BASE_URL}/register`,
  
  // Profile
  PROFILE_NEW: `${API_BASE_URL}/profile/new`,
  PROFILE_ME: `${API_BASE_URL}/profile/me`,
  
  // Projects
  STORE_PROJECT: `${API_BASE_URL}/storeProject`,
  GET_PROJECT: `${API_BASE_URL}/getProject`,
  
  // Search & Version Control
  SEARCH: `${API_BASE_URL}/search`,
  VERSION: (documentId) => `${API_BASE_URL}/version/${documentId}`,
};

// Log current environment (helpful for debugging)
console.log(`🚀 Running in ${ENV} mode`);
console.log(`📡 API Base URL: ${API_BASE_URL}`);
console.log(`🔌 Socket URL: ${SOCKET_URL}`);

export default {
  API_BASE_URL,
  SOCKET_URL,
  API_ENDPOINTS,
  ENV,
};


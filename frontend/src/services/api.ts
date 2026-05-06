import axios from 'axios';
import { useAuthStore } from '../hooks/useAuthStore';

const api = axios.create({
  baseURL: 'http://localhost:8080/api',
  timeout: 5000,
});

api.interceptors.request.use(
  (config) => {
    const token = useAuthStore.getState().token;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Fallback interceptor to mock responses if backend is unavailable
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.warn("API Error caught in fallback interceptor:", error.message);
    
    // Check if it's a network error (backend unreachable)
    if (!error.response || error.code === 'ERR_NETWORK') {
      console.log("Mocking response due to unreachable backend...");
      
      const { url, method } = error.config;
      
      if (url?.includes('/auth/signin') && method === 'post') {
        return Promise.resolve({
          data: { accessToken: "mock-jwt-token-12345" },
          status: 200
        });
      }
      
      if (url?.includes('/auth/signup') && method === 'post') {
        return Promise.resolve({
          data: { message: "Mock user registered successfully" },
          status: 200
        });
      }
    }
    
    return Promise.reject(error);
  }
);

export default api;

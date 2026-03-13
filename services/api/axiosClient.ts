import axios from 'axios';
import { getToken, removeToken } from '../storage/authStorage';
import { router } from 'expo-router';

// In Expo, use the EXPO_PUBLIC prefix for build-time env vars
const baseURL = process.env.EXPO_PUBLIC_SAT2FARM_BASE_URL || 'https://api.sat2farm.mock';

const apiClient = axios.create({
  baseURL,
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
});

// Request interceptor to attach token
apiClient.interceptors.request.use(async (config) => {
  const token = await getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor for errors
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      await removeToken();
      router.replace('/(auth)/login');
    }
    
    // Additional logic for 503 offline banner, etc., can be handled globally or in UI layer
    
    return Promise.reject(error);
  }
);

export default apiClient;

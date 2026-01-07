/**
 * API Service
 * Handles all API calls to the backend
 */

import axios from 'axios';
import { API_CONFIG } from '../utils/constants';
import { getUserToken } from './storage';

// Create axios instance
const apiClient = axios.create({
  baseURL: API_CONFIG.BASE_URL,
  timeout: API_CONFIG.TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
apiClient.interceptors.request.use(
  async (config) => {
    const token = await getUserToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      // Server responded with error
      console.error('API Error:', error.response.data);
      return Promise.reject(error.response.data);
    } else if (error.request) {
      // Request made but no response
      console.error('Network Error:', error.request);
      return Promise.reject({ message: 'Network error. Please check your connection.' });
    } else {
      // Other errors
      console.error('Error:', error.message);
      return Promise.reject({ message: error.message });
    }
  }
);

/**
 * Register new user
 */
export const registerUser = async (userData) => {
  try {
    const response = await apiClient.post(API_CONFIG.ENDPOINTS.REGISTER, userData);
    return { success: true, data: response.data };
  } catch (error) {
    return { success: false, error: error.message || 'Registration failed' };
  }
};

/**
 * Login user
 */
export const loginUser = async (credentials) => {
  try {
    const response = await apiClient.post(API_CONFIG.ENDPOINTS.LOGIN, credentials);
    return { success: true, data: response.data };
  } catch (error) {
    return { success: false, error: error.message || 'Login failed' };
  }
};

/**
 * Get CKD prediction
 * 
 * Expected request body:
 * {
 *   age: number,
 *   gender: string,
 *   blood_pressure: number,
 *   serum_creatinine: number,
 *   blood_urea: number,
 *   blood_glucose: number,
 *   albumin: number,
 *   hemoglobin: number
 * }
 * 
 * Expected response:
 * {
 *   stage: number (1-5),
 *   riskScore: number (0-100),
 *   shapSummary: [
 *     { feature: string, impact: number, value: number }
 *   ]
 * }
 */
export const getCKDPrediction = async (inputData) => {
  try {
    // Transform data to match backend API format (snake_case)
    const requestData = {
      age: parseFloat(inputData.age),
      gender: inputData.gender,
      blood_pressure: parseFloat(inputData.bloodPressure),
      serum_creatinine: parseFloat(inputData.serumCreatinine),
      blood_urea: parseFloat(inputData.bloodUrea),
      blood_glucose: parseFloat(inputData.bloodGlucose),
      albumin: parseFloat(inputData.albumin),
      hemoglobin: parseFloat(inputData.hemoglobin),
    };
    
    const response = await apiClient.post(API_CONFIG.ENDPOINTS.PREDICT, requestData);
    return { success: true, data: response.data };
  } catch (error) {
    // Return mock data if API is not available (for development/testing)
    console.warn('API not available, using mock data:', error);
    return getMockPrediction(inputData);
  }
};

/**
 * Mock prediction for development/testing
 * Remove this in production when backend is ready
 */
const getMockPrediction = (inputData) => {
  // Simple mock logic based on serum creatinine
  const creatinine = parseFloat(inputData.serumCreatinine);
  let stage = 1;
  let riskScore = 10;
  
  if (creatinine > 5) {
    stage = 5;
    riskScore = 95;
  } else if (creatinine > 3) {
    stage = 4;
    riskScore = 80;
  } else if (creatinine > 2) {
    stage = 3;
    riskScore = 60;
  } else if (creatinine > 1.5) {
    stage = 2;
    riskScore = 35;
  }
  
  return {
    success: true,
    data: {
      stage,
      riskScore,
      shapSummary: [
        { feature: 'Serum Creatinine', impact: 0.45, value: creatinine },
        { feature: 'Blood Pressure', impact: 0.25, value: parseFloat(inputData.bloodPressure) },
        { feature: 'Blood Urea', impact: 0.15, value: parseFloat(inputData.bloodUrea) },
        { feature: 'Hemoglobin', impact: -0.10, value: parseFloat(inputData.hemoglobin) },
        { feature: 'Albumin', impact: -0.05, value: parseFloat(inputData.albumin) },
      ],
    },
  };
};

/**
 * Get prediction history from server
 */
export const getPredictionHistory = async () => {
  try {
    const response = await apiClient.get(API_CONFIG.ENDPOINTS.HISTORY);
    return { success: true, data: response.data };
  } catch (error) {
    return { success: false, error: error.message || 'Failed to fetch history' };
  }
};

export default {
  registerUser,
  loginUser,
  getCKDPrediction,
  getPredictionHistory,
};

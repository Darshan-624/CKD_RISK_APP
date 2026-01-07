/**
 * Application constants and configuration
 */

// API Configuration
export const API_CONFIG = {
  // Update this with your actual backend URL
  BASE_URL: 'http://localhost:8000/api',
  // For Android emulator use: 'http://10.0.2.2:8000/api'
  // For iOS simulator use: 'http://localhost:8000/api'
  // For real device use your machine IP: 'http://192.168.x.x:8000/api'
  
  ENDPOINTS: {
    PREDICT: '/predict',
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    HISTORY: '/history',
  },
  TIMEOUT: 30000,
};

// CKD Input Field Configurations
export const CKD_FIELDS = {
  age: {
    label: 'Age',
    placeholder: 'Enter age',
    unit: 'years',
    min: 1,
    max: 120,
    keyboardType: 'numeric',
  },
  gender: {
    label: 'Gender',
    placeholder: 'Select gender',
    options: ['Male', 'Female', 'Other'],
  },
  bloodPressure: {
    label: 'Blood Pressure',
    placeholder: 'Enter systolic BP',
    unit: 'mmHg',
    min: 60,
    max: 250,
    keyboardType: 'numeric',
    hint: 'Normal: 90-120 mmHg',
  },
  serumCreatinine: {
    label: 'Serum Creatinine',
    placeholder: 'Enter serum creatinine',
    unit: 'mg/dL',
    min: 0.5,
    max: 15,
    keyboardType: 'decimal-pad',
    hint: 'Normal: 0.7-1.3 mg/dL',
  },
  bloodUrea: {
    label: 'Blood Urea',
    placeholder: 'Enter blood urea',
    unit: 'mg/dL',
    min: 5,
    max: 200,
    keyboardType: 'decimal-pad',
    hint: 'Normal: 7-20 mg/dL',
  },
  bloodGlucose: {
    label: 'Blood Glucose',
    placeholder: 'Enter blood glucose',
    unit: 'mg/dL',
    min: 50,
    max: 500,
    keyboardType: 'numeric',
    hint: 'Normal (fasting): 70-100 mg/dL',
  },
  albumin: {
    label: 'Albumin',
    placeholder: 'Enter albumin level',
    unit: 'g/dL',
    min: 1,
    max: 6,
    keyboardType: 'decimal-pad',
    hint: 'Normal: 3.5-5.5 g/dL',
  },
  hemoglobin: {
    label: 'Hemoglobin',
    placeholder: 'Enter hemoglobin',
    unit: 'g/dL',
    min: 5,
    max: 20,
    keyboardType: 'decimal-pad',
    hint: 'Normal: 12-17 g/dL',
  },
};

// CKD Stage Information
export const CKD_STAGES = {
  1: {
    name: 'Stage 1',
    description: 'Kidney damage with normal or high GFR',
    range: 'GFR ≥ 90',
    color: '#4CAF50',
    advice: 'Monitor kidney health regularly. Maintain a healthy lifestyle.',
  },
  2: {
    name: 'Stage 2',
    description: 'Kidney damage with mild decrease in GFR',
    range: 'GFR 60-89',
    color: '#8BC34A',
    advice: 'Regular checkups recommended. Focus on blood pressure and blood sugar control.',
  },
  3: {
    name: 'Stage 3',
    description: 'Moderate decrease in GFR',
    range: 'GFR 30-59',
    color: '#FF9800',
    advice: 'Consult a nephrologist. Follow dietary restrictions and medication as prescribed.',
  },
  4: {
    name: 'Stage 4',
    description: 'Severe decrease in GFR',
    range: 'GFR 15-29',
    color: '#FF5722',
    advice: 'Prepare for dialysis or transplant. Regular specialist consultation required.',
  },
  5: {
    name: 'Stage 5',
    description: 'Kidney failure',
    range: 'GFR < 15',
    color: '#F44336',
    advice: 'Immediate medical attention required. Dialysis or transplant necessary.',
  },
};

// Medical Disclaimer
export const MEDICAL_DISCLAIMER = `IMPORTANT MEDICAL DISCLAIMER

This application is designed for educational and self-assessment purposes only. It is NOT a substitute for professional medical advice, diagnosis, or treatment.

Key Points:
• This app uses AI/ML models for prediction purposes only
• Results are NOT clinical diagnoses
• Always consult qualified healthcare professionals
• Do not make medical decisions based solely on this app
• In case of emergency, contact your doctor immediately

By using this app, you acknowledge and accept these terms.`;

// Storage Keys
export const STORAGE_KEYS = {
  USER_TOKEN: '@user_token',
  USER_DATA: '@user_data',
  PREDICTION_HISTORY: '@prediction_history',
  CONSENT_GIVEN: '@consent_given',
};

// Navigation Routes
export const ROUTES = {
  SPLASH: 'Splash',
  LOGIN: 'Login',
  REGISTER: 'Register',
  HOME: 'Home',
  CKD_INPUT: 'CKDInput',
  PREDICTION_RESULT: 'PredictionResult',
  SHAP_EXPLANATION: 'ShapExplanation',
  HISTORY: 'History',
  PROFILE: 'Profile',
};

export default {
  API_CONFIG,
  CKD_FIELDS,
  CKD_STAGES,
  MEDICAL_DISCLAIMER,
  STORAGE_KEYS,
  ROUTES,
};

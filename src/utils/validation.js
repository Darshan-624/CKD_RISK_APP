/**
 * Input Validation Utilities
 * Validates user input for CKD risk assessment
 */

import { CKD_FIELDS } from './constants';

/**
 * Validate a numeric field
 */
export const validateNumericField = (fieldName, value) => {
  const config = CKD_FIELDS[fieldName];
  
  if (!value || value.trim() === '') {
    return { valid: false, error: `${config.label} is required` };
  }
  
  const numValue = parseFloat(value);
  
  if (isNaN(numValue)) {
    return { valid: false, error: `${config.label} must be a valid number` };
  }
  
  if (config.min && numValue < config.min) {
    return { valid: false, error: `${config.label} must be at least ${config.min}` };
  }
  
  if (config.max && numValue > config.max) {
    return { valid: false, error: `${config.label} must not exceed ${config.max}` };
  }
  
  return { valid: true, value: numValue };
};

/**
 * Validate gender field
 */
export const validateGender = (value) => {
  if (!value || value.trim() === '') {
    return { valid: false, error: 'Gender is required' };
  }
  
  const validGenders = ['Male', 'Female', 'Other'];
  if (!validGenders.includes(value)) {
    return { valid: false, error: 'Invalid gender selection' };
  }
  
  return { valid: true, value };
};

/**
 * Validate email
 */
export const validateEmail = (email) => {
  if (!email || email.trim() === '') {
    return { valid: false, error: 'Email is required' };
  }
  
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { valid: false, error: 'Invalid email format' };
  }
  
  return { valid: true, value: email.trim() };
};

/**
 * Validate password
 */
export const validatePassword = (password) => {
  if (!password || password.trim() === '') {
    return { valid: false, error: 'Password is required' };
  }
  
  if (password.length < 6) {
    return { valid: false, error: 'Password must be at least 6 characters' };
  }
  
  return { valid: true, value: password };
};

/**
 * Validate all CKD input fields
 */
export const validateCKDInputs = (inputs) => {
  const errors = {};
  let isValid = true;
  
  // Validate age
  const ageValidation = validateNumericField('age', inputs.age);
  if (!ageValidation.valid) {
    errors.age = ageValidation.error;
    isValid = false;
  }
  
  // Validate gender
  const genderValidation = validateGender(inputs.gender);
  if (!genderValidation.valid) {
    errors.gender = genderValidation.error;
    isValid = false;
  }
  
  // Validate blood pressure
  const bpValidation = validateNumericField('bloodPressure', inputs.bloodPressure);
  if (!bpValidation.valid) {
    errors.bloodPressure = bpValidation.error;
    isValid = false;
  }
  
  // Validate serum creatinine
  const creatinineValidation = validateNumericField('serumCreatinine', inputs.serumCreatinine);
  if (!creatinineValidation.valid) {
    errors.serumCreatinine = creatinineValidation.error;
    isValid = false;
  }
  
  // Validate blood urea
  const ureaValidation = validateNumericField('bloodUrea', inputs.bloodUrea);
  if (!ureaValidation.valid) {
    errors.bloodUrea = ureaValidation.error;
    isValid = false;
  }
  
  // Validate blood glucose
  const glucoseValidation = validateNumericField('bloodGlucose', inputs.bloodGlucose);
  if (!glucoseValidation.valid) {
    errors.bloodGlucose = glucoseValidation.error;
    isValid = false;
  }
  
  // Validate albumin
  const albuminValidation = validateNumericField('albumin', inputs.albumin);
  if (!albuminValidation.valid) {
    errors.albumin = albuminValidation.error;
    isValid = false;
  }
  
  // Validate hemoglobin
  const hemoglobinValidation = validateNumericField('hemoglobin', inputs.hemoglobin);
  if (!hemoglobinValidation.valid) {
    errors.hemoglobin = hemoglobinValidation.error;
    isValid = false;
  }
  
  return { isValid, errors };
};

export default {
  validateNumericField,
  validateGender,
  validateEmail,
  validatePassword,
  validateCKDInputs,
};

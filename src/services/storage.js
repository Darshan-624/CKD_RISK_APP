/**
 * AsyncStorage Service
 * Handles all local storage operations
 */

import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from '../utils/constants';

/**
 * Store user token
 */
export const storeUserToken = async (token) => {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.USER_TOKEN, token);
    return true;
  } catch (error) {
    console.error('Error storing user token:', error);
    return false;
  }
};

/**
 * Get user token
 */
export const getUserToken = async () => {
  try {
    const token = await AsyncStorage.getItem(STORAGE_KEYS.USER_TOKEN);
    return token;
  } catch (error) {
    console.error('Error getting user token:', error);
    return null;
  }
};

/**
 * Store user data
 */
export const storeUserData = async (userData) => {
  try {
    const jsonValue = JSON.stringify(userData);
    await AsyncStorage.setItem(STORAGE_KEYS.USER_DATA, jsonValue);
    return true;
  } catch (error) {
    console.error('Error storing user data:', error);
    return false;
  }
};

/**
 * Get user data
 */
export const getUserData = async () => {
  try {
    const jsonValue = await AsyncStorage.getItem(STORAGE_KEYS.USER_DATA);
    return jsonValue != null ? JSON.parse(jsonValue) : null;
  } catch (error) {
    console.error('Error getting user data:', error);
    return null;
  }
};

/**
 * Store consent status
 */
export const storeConsent = async (consentGiven) => {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.CONSENT_GIVEN, consentGiven.toString());
    return true;
  } catch (error) {
    console.error('Error storing consent:', error);
    return false;
  }
};

/**
 * Get consent status
 */
export const getConsent = async () => {
  try {
    const consent = await AsyncStorage.getItem(STORAGE_KEYS.CONSENT_GIVEN);
    return consent === 'true';
  } catch (error) {
    console.error('Error getting consent:', error);
    return false;
  }
};

/**
 * Add prediction to history
 */
export const addPredictionToHistory = async (prediction) => {
  try {
    const history = await getPredictionHistory();
    const newHistory = [
      {
        ...prediction,
        timestamp: new Date().toISOString(),
        id: Date.now().toString(),
      },
      ...history,
    ];
    
    const jsonValue = JSON.stringify(newHistory);
    await AsyncStorage.setItem(STORAGE_KEYS.PREDICTION_HISTORY, jsonValue);
    return true;
  } catch (error) {
    console.error('Error adding prediction to history:', error);
    return false;
  }
};

/**
 * Get prediction history
 */
export const getPredictionHistory = async () => {
  try {
    const jsonValue = await AsyncStorage.getItem(STORAGE_KEYS.PREDICTION_HISTORY);
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  } catch (error) {
    console.error('Error getting prediction history:', error);
    return [];
  }
};

/**
 * Get latest prediction
 */
export const getLatestPrediction = async () => {
  try {
    const history = await getPredictionHistory();
    return history.length > 0 ? history[0] : null;
  } catch (error) {
    console.error('Error getting latest prediction:', error);
    return null;
  }
};

/**
 * Clear all data (logout)
 */
export const clearAllData = async () => {
  try {
    await AsyncStorage.multiRemove([
      STORAGE_KEYS.USER_TOKEN,
      STORAGE_KEYS.USER_DATA,
    ]);
    return true;
  } catch (error) {
    console.error('Error clearing data:', error);
    return false;
  }
};

/**
 * Clear prediction history
 */
export const clearPredictionHistory = async () => {
  try {
    await AsyncStorage.removeItem(STORAGE_KEYS.PREDICTION_HISTORY);
    return true;
  } catch (error) {
    console.error('Error clearing prediction history:', error);
    return false;
  }
};

export default {
  storeUserToken,
  getUserToken,
  storeUserData,
  getUserData,
  storeConsent,
  getConsent,
  addPredictionToHistory,
  getPredictionHistory,
  getLatestPrediction,
  clearAllData,
  clearPredictionHistory,
};

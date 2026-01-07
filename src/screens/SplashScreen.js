/**
 * Splash Screen
 * Initial loading screen with app branding
 */

import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import colors from '../styles/colors';
import { ROUTES } from '../utils/constants';
import { getUserToken } from '../services/storage';

const SplashScreen = () => {
  const navigation = useNavigation();

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    // Simulate splash delay
    setTimeout(async () => {
      const token = await getUserToken();
      
      if (token) {
        // User is logged in, go to home
        navigation.replace(ROUTES.HOME);
      } else {
        // User is not logged in, go to login
        navigation.replace(ROUTES.LOGIN);
      }
    }, 2000);
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        {/* App Logo - You can replace this with an actual image */}
        <View style={styles.logoContainer}>
          <Text style={styles.logoEmoji}>🏥</Text>
        </View>
        
        <Text style={styles.title}>CKD Risk Assessment</Text>
        <Text style={styles.subtitle}>
          Self-Assessment and Stage-wise Prediction
        </Text>
        <Text style={styles.subtitle}>using Explainable AI</Text>
        
        <View style={styles.footer}>
          <Text style={styles.footerText}>Powered by XGBoost & SHAP</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  logoContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 32,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  logoEmoji: {
    fontSize: 64,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.white,
    textAlign: 'center',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 16,
    color: colors.white,
    textAlign: 'center',
    opacity: 0.9,
  },
  footer: {
    position: 'absolute',
    bottom: -200,
  },
  footerText: {
    fontSize: 14,
    color: colors.white,
    opacity: 0.7,
  },
});

export default SplashScreen;

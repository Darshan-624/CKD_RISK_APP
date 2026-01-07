/**
 * Profile & Settings Screen
 * User profile management and app settings
 */

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Header from '../components/Header';
import Button from '../components/Button';
import colors from '../styles/colors';
import { ROUTES, MEDICAL_DISCLAIMER } from '../utils/constants';
import { getUserData, clearAllData, clearPredictionHistory } from '../services/storage';

const ProfileScreen = () => {
  const navigation = useNavigation();
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = async () => {
    const data = await getUserData();
    setUserData(data);
  };

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            await clearAllData();
            navigation.replace(ROUTES.LOGIN);
          },
        },
      ]
    );
  };

  const showDisclaimer = () => {
    Alert.alert('Medical Disclaimer', MEDICAL_DISCLAIMER);
  };

  const showAbout = () => {
    Alert.alert(
      'About This App',
      'CKD Risk Assessment App\n\n' +
      'Version: 1.0.0\n\n' +
      'A mobile application for self-assessment and stage-wise prediction of Chronic Kidney Disease using Explainable AI.\n\n' +
      'Technology Stack:\n' +
      '• Machine Learning: XGBoost\n' +
      '• Explainability: SHAP\n' +
      '• Platform: React Native CLI\n\n' +
      'Developed as a final-year engineering capstone project.'
    );
  };

  const MenuItem = ({ emoji, title, onPress, showArrow = true }) => (
    <TouchableOpacity style={styles.menuItem} onPress={onPress}>
      <View style={styles.menuItemLeft}>
        <Text style={styles.menuEmoji}>{emoji}</Text>
        <Text style={styles.menuTitle}>{title}</Text>
      </View>
      {showArrow && <Text style={styles.menuArrow}>→</Text>}
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Header title="Profile & Settings" />
      
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        <View style={styles.profileCard}>
          <View style={styles.avatarContainer}>
            <Text style={styles.avatarEmoji}>👤</Text>
          </View>
          <Text style={styles.userName}>{userData?.name || 'Guest User'}</Text>
          <Text style={styles.userEmail}>{userData?.email || 'guest@demo.com'}</Text>
          {userData?.age && (
            <Text style={styles.userInfo}>Age: {userData.age} years</Text>
          )}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account</Text>
          <MenuItem
            emoji="📧"
            title="Email"
            onPress={() => {}}
            showArrow={false}
          />
          {!userData?.isGuest && (
            <MenuItem
              emoji="🔒"
              title="Change Password"
              onPress={() => Alert.alert('Feature Coming Soon', 'This feature will be available in the next update.')}
            />
          )}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>App Information</Text>
          <MenuItem
            emoji="ℹ️"
            title="About This App"
            onPress={showAbout}
          />
          <MenuItem
            emoji="⚕️"
            title="Medical Disclaimer"
            onPress={showDisclaimer}
          />
          <MenuItem
            emoji="📖"
            title="How It Works"
            onPress={() => Alert.alert(
              'How It Works',
              'This app uses:\n\n' +
              '1. XGBoost - A machine learning algorithm trained on clinical CKD data\n\n' +
              '2. SHAP - Provides transparent explanations of AI predictions\n\n' +
              '3. 8 Clinical Parameters - Age, Gender, Blood Pressure, Serum Creatinine, Blood Urea, Blood Glucose, Albumin, and Hemoglobin\n\n' +
              '4. Stage Classification - Predicts CKD stage (1-5) with risk percentage'
            )}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Data & Privacy</Text>
          <MenuItem
            emoji="🗑️"
            title="Clear History"
            onPress={() => {
              Alert.alert(
                'Clear History',
                'This will delete all your prediction history.',
                [
                  { text: 'Cancel', style: 'cancel' },
                  {
                    text: 'Clear',
                    style: 'destructive',
                    onPress: async () => {
                      await clearPredictionHistory();
                      Alert.alert('Success', 'History cleared');
                    },
                  },
                ]
              );
            }}
          />
          <MenuItem
            emoji="🔐"
            title="Privacy Policy"
            onPress={() => Alert.alert(
              'Privacy Policy',
              'Your data privacy is important to us.\n\n' +
              '• All data is stored locally on your device\n' +
              '• No personal health data is shared with third parties\n' +
              '• Predictions are processed securely\n' +
              '• You can delete your data anytime'
            )}
          />
        </View>

        <View style={styles.dangerZone}>
          <Button
            title="Logout"
            onPress={handleLogout}
            variant="danger"
            style={styles.logoutButton}
          />
        </View>

        <Text style={styles.version}>Version 1.0.0</Text>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 24,
  },
  profileCard: {
    backgroundColor: colors.white,
    alignItems: 'center',
    paddingVertical: 32,
    marginBottom: 16,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  avatarContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatarEmoji: {
    fontSize: 48,
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 16,
    color: colors.textSecondary,
    marginBottom: 4,
  },
  userInfo: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  section: {
    backgroundColor: colors.white,
    marginBottom: 16,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textSecondary,
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 8,
    backgroundColor: colors.background,
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  menuEmoji: {
    fontSize: 24,
    marginRight: 12,
  },
  menuTitle: {
    fontSize: 16,
    color: colors.text,
  },
  menuArrow: {
    fontSize: 18,
    color: colors.textLight,
  },
  dangerZone: {
    paddingHorizontal: 16,
    marginTop: 16,
  },
  logoutButton: {
    marginBottom: 16,
  },
  version: {
    textAlign: 'center',
    fontSize: 12,
    color: colors.textLight,
    marginTop: 8,
  },
});

export default ProfileScreen;

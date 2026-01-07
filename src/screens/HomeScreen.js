/**
 * Home Dashboard Screen
 * Main landing screen after authentication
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
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import Header from '../components/Header';
import Button from '../components/Button';
import RiskIndicator from '../components/RiskIndicator';
import colors from '../styles/colors';
import { ROUTES } from '../utils/constants';
import { getUserData, getLatestPrediction, clearAllData } from '../services/storage';

const HomeScreen = () => {
  const navigation = useNavigation();
  const [userData, setUserData] = useState(null);
  const [latestPrediction, setLatestPrediction] = useState(null);

  useFocusEffect(
    React.useCallback(() => {
      loadData();
    }, [])
  );

  const loadData = async () => {
    const user = await getUserData();
    const prediction = await getLatestPrediction();
    setUserData(user);
    setLatestPrediction(prediction);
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

  const LogoutButton = () => (
    <TouchableOpacity onPress={handleLogout}>
      <Text style={styles.logoutText}>Logout</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Header 
        title="CKD Assessment" 
        showBackButton={false}
        rightComponent={<LogoutButton />}
      />
      
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        <View style={styles.welcomeSection}>
          <Text style={styles.welcomeText}>
            Welcome, {userData?.name || userData?.email?.split('@')[0] || 'User'}!
          </Text>
          <Text style={styles.welcomeSubtext}>
            Monitor your kidney health with AI-powered assessment
          </Text>
        </View>

        {latestPrediction && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Latest Assessment</Text>
            <RiskIndicator
              stage={latestPrediction.stage}
              riskScore={latestPrediction.riskScore}
              showDetails={false}
            />
            <Text style={styles.timestamp}>
              {new Date(latestPrediction.timestamp).toLocaleDateString()}
            </Text>
            <Button
              title="View Details"
              onPress={() => navigation.navigate(ROUTES.SHAP_EXPLANATION, {
                prediction: latestPrediction,
              })}
              variant="outline"
              style={styles.detailsButton}
            />
          </View>
        )}

        <View style={styles.actionsSection}>
          <TouchableOpacity
            style={[styles.actionCard, styles.primaryAction]}
            onPress={() => navigation.navigate(ROUTES.CKD_INPUT)}
          >
            <Text style={styles.actionEmoji}>🩺</Text>
            <Text style={styles.actionTitle}>Check CKD Risk</Text>
            <Text style={styles.actionDescription}>
              Start a new kidney health assessment
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionCard}
            onPress={() => navigation.navigate(ROUTES.HISTORY)}
          >
            <Text style={styles.actionEmoji}>📊</Text>
            <Text style={styles.actionTitle}>View History</Text>
            <Text style={styles.actionDescription}>
              Track your health trends over time
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionCard}
            onPress={() => navigation.navigate(ROUTES.PROFILE)}
          >
            <Text style={styles.actionEmoji}>👤</Text>
            <Text style={styles.actionTitle}>Profile & Settings</Text>
            <Text style={styles.actionDescription}>
              Manage your account and preferences
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoEmoji}>ℹ️</Text>
          <Text style={styles.infoTitle}>Important Notice</Text>
          <Text style={styles.infoText}>
            This app provides risk assessment only. Always consult healthcare professionals 
            for medical advice, diagnosis, or treatment.
          </Text>
        </View>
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
  welcomeSection: {
    padding: 24,
    backgroundColor: colors.primary,
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.white,
    marginBottom: 8,
  },
  welcomeSubtext: {
    fontSize: 16,
    color: colors.white,
    opacity: 0.9,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 16,
    marginTop: 16,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 12,
  },
  timestamp: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: 8,
  },
  detailsButton: {
    marginTop: 12,
  },
  actionsSection: {
    padding: 16,
  },
  actionCard: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 20,
    marginBottom: 12,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  primaryAction: {
    backgroundColor: colors.primaryLight,
  },
  actionEmoji: {
    fontSize: 32,
    marginBottom: 8,
  },
  actionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
  },
  actionDescription: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  infoCard: {
    backgroundColor: colors.info + '15',
    borderLeftWidth: 4,
    borderLeftColor: colors.info,
    borderRadius: 8,
    padding: 16,
    marginHorizontal: 16,
    marginTop: 8,
  },
  infoEmoji: {
    fontSize: 24,
    marginBottom: 8,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 8,
  },
  infoText: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 20,
  },
  logoutText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: '600',
  },
});

export default HomeScreen;

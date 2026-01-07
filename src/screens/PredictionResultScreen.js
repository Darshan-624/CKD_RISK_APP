/**
 * Prediction Result Screen
 * Displays CKD stage, risk score, and medical advice
 */

import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import Header from '../components/Header';
import Button from '../components/Button';
import RiskIndicator from '../components/RiskIndicator';
import colors from '../styles/colors';
import { ROUTES, CKD_STAGES } from '../utils/constants';

const PredictionResultScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { prediction, inputs } = route.params;

  const stageInfo = CKD_STAGES[prediction.stage] || CKD_STAGES[1];

  return (
    <View style={styles.container}>
      <Header title="Assessment Result" />
      
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        <View style={styles.resultCard}>
          <Text style={styles.resultTitle}>Your CKD Risk Assessment</Text>
          
          <RiskIndicator
            stage={prediction.stage}
            riskScore={prediction.riskScore}
            showDetails={true}
          />
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Medical Advice</Text>
          <View style={[styles.adviceCard, { borderLeftColor: stageInfo.color }]}>
            <Text style={styles.adviceText}>{stageInfo.advice}</Text>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>What This Means</Text>
          <Text style={styles.bodyText}>
            Based on your clinical parameters, our AI model has predicted that you are at{' '}
            <Text style={[styles.boldText, { color: stageInfo.color }]}>
              {stageInfo.name}
            </Text>
            {' '}of Chronic Kidney Disease.
          </Text>
          <Text style={[styles.bodyText, styles.marginTop]}>
            This assessment uses machine learning (XGBoost) trained on clinical data to estimate your CKD risk.
          </Text>
        </View>

        <View style={styles.disclaimerCard}>
          <Text style={styles.disclaimerEmoji}>⚠️</Text>
          <Text style={styles.disclaimerTitle}>Important Disclaimer</Text>
          <Text style={styles.disclaimerText}>
            This is an AI-based prediction for educational and screening purposes only. 
            It is NOT a medical diagnosis. Please consult a qualified healthcare professional 
            for proper medical evaluation and treatment.
          </Text>
        </View>

        <View style={styles.actionsContainer}>
          <Button
            title="View AI Explanation"
            onPress={() => navigation.navigate(ROUTES.SHAP_EXPLANATION, {
              prediction,
              inputs,
            })}
            style={styles.actionButton}
          />

          <Button
            title="View History"
            onPress={() => navigation.navigate(ROUTES.HISTORY)}
            variant="outline"
            style={styles.actionButton}
          />

          <Button
            title="Back to Home"
            onPress={() => navigation.navigate(ROUTES.HOME)}
            variant="secondary"
            style={styles.actionButton}
          />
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
  resultCard: {
    backgroundColor: colors.white,
    padding: 20,
    marginBottom: 16,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  resultTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
    textAlign: 'center',
    marginBottom: 16,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 16,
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
  adviceCard: {
    backgroundColor: colors.background,
    borderLeftWidth: 4,
    borderRadius: 8,
    padding: 16,
  },
  adviceText: {
    fontSize: 15,
    color: colors.text,
    lineHeight: 22,
  },
  bodyText: {
    fontSize: 15,
    color: colors.textSecondary,
    lineHeight: 22,
  },
  boldText: {
    fontWeight: '600',
  },
  marginTop: {
    marginTop: 12,
  },
  disclaimerCard: {
    backgroundColor: colors.warning + '15',
    borderLeftWidth: 4,
    borderLeftColor: colors.warning,
    borderRadius: 8,
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 16,
  },
  disclaimerEmoji: {
    fontSize: 24,
    marginBottom: 8,
  },
  disclaimerTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 8,
  },
  disclaimerText: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 20,
  },
  actionsContainer: {
    paddingHorizontal: 16,
  },
  actionButton: {
    marginBottom: 12,
  },
});

export default PredictionResultScreen;

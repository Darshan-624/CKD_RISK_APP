/**
 * SHAP Explanation Screen
 * Displays explainable AI insights using SHAP values
 */

import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useRoute } from '@react-navigation/native';
import Header from '../components/Header';
import colors from '../styles/colors';

const ShapExplanationScreen = () => {
  const route = useRoute();
  const { prediction, inputs } = route.params;

  // Sort SHAP values by absolute impact
  const sortedShapValues = [...prediction.shapSummary].sort(
    (a, b) => Math.abs(b.impact) - Math.abs(a.impact)
  );

  const getImpactColor = (impact) => {
    if (impact > 0.2) return colors.danger;
    if (impact > 0) return colors.warning;
    if (impact < -0.1) return colors.success;
    return colors.textSecondary;
  };

  const getImpactText = (impact) => {
    if (impact > 0) return 'Increases Risk';
    if (impact < 0) return 'Decreases Risk';
    return 'Neutral Impact';
  };

  const getImpactBarWidth = (impact) => {
    // Convert impact to percentage (assuming impact ranges from -1 to 1)
    const absImpact = Math.abs(impact);
    return Math.min(absImpact * 100, 100);
  };

  return (
    <View style={styles.container}>
      <Header title="AI Explanation" />
      
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        <View style={styles.headerCard}>
          <Text style={styles.headerEmoji}>🤖</Text>
          <Text style={styles.headerTitle}>How AI Made This Prediction</Text>
          <Text style={styles.headerText}>
            Using SHAP (SHapley Additive exPlanations), we can see which factors 
            most influenced your CKD risk prediction. This makes the AI decision transparent and understandable.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Feature Importance</Text>
          <Text style={styles.cardSubtitle}>
            Top factors affecting your prediction (ordered by impact)
          </Text>

          {sortedShapValues.map((item, index) => (
            <View key={index} style={styles.featureItem}>
              <View style={styles.featureHeader}>
                <View style={styles.featureInfo}>
                  <Text style={styles.featureName}>{item.feature}</Text>
                  <Text style={styles.featureValue}>Value: {item.value?.toFixed(2)}</Text>
                </View>
                <View style={styles.impactBadge}>
                  <Text style={[styles.impactText, { color: getImpactColor(item.impact) }]}>
                    {getImpactText(item.impact)}
                  </Text>
                </View>
              </View>

              <View style={styles.impactBarContainer}>
                <View
                  style={[
                    styles.impactBar,
                    {
                      width: `${getImpactBarWidth(item.impact)}%`,
                      backgroundColor: getImpactColor(item.impact),
                    },
                  ]}
                />
              </View>

              <Text style={styles.impactValue}>
                Impact: {(item.impact * 100).toFixed(1)}%
              </Text>
            </View>
          ))}
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Understanding Your Results</Text>
          
          <View style={styles.infoBox}>
            <Text style={styles.infoBoxEmoji}>📊</Text>
            <Text style={styles.infoBoxTitle}>What is SHAP?</Text>
            <Text style={styles.infoBoxText}>
              SHAP values show how much each clinical parameter contributed to your risk score. 
              Positive values increase risk, while negative values decrease it.
            </Text>
          </View>

          <View style={styles.infoBox}>
            <Text style={styles.infoBoxEmoji}>🎯</Text>
            <Text style={styles.infoBoxTitle}>Key Insights</Text>
            <Text style={styles.infoBoxText}>
              Focus on the top factors with highest impact. Discuss these with your healthcare 
              provider to understand what changes might help improve your kidney health.
            </Text>
          </View>

          <View style={styles.infoBox}>
            <Text style={styles.infoBoxEmoji}>💡</Text>
            <Text style={styles.infoBoxTitle}>Take Action</Text>
            <Text style={styles.infoBoxText}>
              While this AI model provides insights, only a qualified healthcare professional 
              can provide personalized medical advice and treatment plans.
            </Text>
          </View>
        </View>

        <View style={styles.technicalCard}>
          <Text style={styles.technicalTitle}>Technical Details</Text>
          <Text style={styles.technicalText}>
            • Model: XGBoost Classifier{'\n'}
            • Explainability: SHAP (SHapley Additive exPlanations){'\n'}
            • Features: 8 clinical parameters{'\n'}
            • Output: CKD Stage (1-5) with risk probability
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
  headerCard: {
    backgroundColor: colors.primary,
    padding: 20,
    alignItems: 'center',
    marginBottom: 16,
  },
  headerEmoji: {
    fontSize: 48,
    marginBottom: 12,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.white,
    marginBottom: 12,
    textAlign: 'center',
  },
  headerText: {
    fontSize: 15,
    color: colors.white,
    textAlign: 'center',
    lineHeight: 22,
    opacity: 0.95,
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
    marginBottom: 4,
  },
  cardSubtitle: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 16,
  },
  featureItem: {
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  featureHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  featureInfo: {
    flex: 1,
  },
  featureName: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
  },
  featureValue: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  impactBadge: {
    marginLeft: 8,
  },
  impactText: {
    fontSize: 12,
    fontWeight: '600',
  },
  impactBarContainer: {
    height: 8,
    backgroundColor: colors.border,
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 8,
  },
  impactBar: {
    height: '100%',
    borderRadius: 4,
  },
  impactValue: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  infoBox: {
    backgroundColor: colors.background,
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },
  infoBoxEmoji: {
    fontSize: 20,
    marginBottom: 6,
  },
  infoBoxTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 6,
  },
  infoBoxText: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 20,
  },
  technicalCard: {
    backgroundColor: colors.text,
    borderRadius: 8,
    padding: 16,
    marginHorizontal: 16,
  },
  technicalTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.white,
    marginBottom: 12,
  },
  technicalText: {
    fontSize: 14,
    color: colors.white,
    lineHeight: 20,
    opacity: 0.9,
  },
});

export default ShapExplanationScreen;

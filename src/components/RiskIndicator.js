/**
 * Risk Indicator Component
 * Visual indicator for CKD risk level with color coding
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import colors from '../styles/colors';
import { CKD_STAGES } from '../utils/constants';

const RiskIndicator = ({ stage, riskScore, showDetails = true }) => {
  const stageInfo = CKD_STAGES[stage] || CKD_STAGES[1];
  const stageColor = stageInfo.color;

  const getRiskLevel = (score) => {
    if (score < 20) return 'Low';
    if (score < 40) return 'Mild';
    if (score < 60) return 'Moderate';
    if (score < 80) return 'High';
    return 'Very High';
  };

  return (
    <View style={styles.container}>
      <View style={[styles.indicator, { backgroundColor: stageColor }]}>
        <Text style={styles.stageText}>{stageInfo.name}</Text>
        <Text style={styles.scoreText}>{riskScore}%</Text>
        <Text style={styles.riskLevelText}>{getRiskLevel(riskScore)} Risk</Text>
      </View>
      
      {showDetails && (
        <View style={styles.details}>
          <Text style={styles.detailsTitle}>{stageInfo.description}</Text>
          <Text style={styles.detailsRange}>{stageInfo.range}</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 16,
  },
  indicator: {
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 3,
  },
  stageText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.white,
    marginBottom: 8,
  },
  scoreText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: colors.white,
    marginBottom: 4,
  },
  riskLevelText: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.white,
  },
  details: {
    marginTop: 16,
    padding: 16,
    backgroundColor: colors.white,
    borderRadius: 8,
  },
  detailsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
  },
  detailsRange: {
    fontSize: 14,
    color: colors.textSecondary,
  },
});

export default RiskIndicator;

/**
 * History Screen
 * Displays past predictions and trends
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
import colors from '../styles/colors';
import { ROUTES, CKD_STAGES } from '../utils/constants';
import { getPredictionHistory, clearPredictionHistory } from '../services/storage';

const HistoryScreen = () => {
  const navigation = useNavigation();
  const [history, setHistory] = useState([]);

  useFocusEffect(
    React.useCallback(() => {
      loadHistory();
    }, [])
  );

  const loadHistory = async () => {
    const data = await getPredictionHistory();
    setHistory(data);
  };

  const handleClearHistory = () => {
    Alert.alert(
      'Clear History',
      'Are you sure you want to delete all prediction history? This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: async () => {
            await clearPredictionHistory();
            setHistory([]);
            Alert.alert('Success', 'History cleared successfully');
          },
        },
      ]
    );
  };

  const getRiskLevel = (score) => {
    if (score < 20) return { level: 'Low', color: colors.success };
    if (score < 40) return { level: 'Mild', color: colors.stage2 };
    if (score < 60) return { level: 'Moderate', color: colors.warning };
    if (score < 80) return { level: 'High', color: colors.stage4 };
    return { level: 'Very High', color: colors.danger };
  };

  const HistoryItem = ({ item, index }) => {
    const stageInfo = CKD_STAGES[item.stage];
    const riskInfo = getRiskLevel(item.riskScore);
    const date = new Date(item.timestamp);

    return (
      <TouchableOpacity
        style={styles.historyItem}
        onPress={() => navigation.navigate(ROUTES.SHAP_EXPLANATION, {
          prediction: item,
          inputs: item.inputs,
        })}
      >
        <View style={styles.historyHeader}>
          <View style={[styles.stageBadge, { backgroundColor: stageInfo.color }]}>
            <Text style={styles.stageText}>{stageInfo.name}</Text>
          </View>
          <Text style={styles.dateText}>
            {date.toLocaleDateString()} {date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </Text>
        </View>

        <View style={styles.historyContent}>
          <View style={styles.riskContainer}>
            <Text style={styles.riskLabel}>Risk Score</Text>
            <Text style={[styles.riskScore, { color: riskInfo.color }]}>
              {item.riskScore}%
            </Text>
            <Text style={[styles.riskLevel, { color: riskInfo.color }]}>
              {riskInfo.level} Risk
            </Text>
          </View>

          <View style={styles.detailsContainer}>
            <Text style={styles.detailsText}>{stageInfo.description}</Text>
            <Text style={styles.viewDetails}>Tap to view details →</Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <Header title="Prediction History" />
      
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        {history.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>📊</Text>
            <Text style={styles.emptyTitle}>No History Yet</Text>
            <Text style={styles.emptyText}>
              Your CKD assessment history will appear here once you complete your first prediction.
            </Text>
            <Button
              title="Start Assessment"
              onPress={() => navigation.navigate(ROUTES.CKD_INPUT)}
              style={styles.emptyButton}
            />
          </View>
        ) : (
          <>
            <View style={styles.statsCard}>
              <Text style={styles.statsTitle}>Summary</Text>
              <View style={styles.statsRow}>
                <View style={styles.statItem}>
                  <Text style={styles.statValue}>{history.length}</Text>
                  <Text style={styles.statLabel}>Total Tests</Text>
                </View>
                <View style={styles.statItem}>
                  <Text style={styles.statValue}>
                    {history[0]?.riskScore || 0}%
                  </Text>
                  <Text style={styles.statLabel}>Latest Score</Text>
                </View>
                <View style={styles.statItem}>
                  <Text style={styles.statValue}>
                    {CKD_STAGES[history[0]?.stage]?.name || 'N/A'}
                  </Text>
                  <Text style={styles.statLabel}>Current Stage</Text>
                </View>
              </View>
            </View>

            <View style={styles.listHeader}>
              <Text style={styles.listTitle}>Assessment History</Text>
              <TouchableOpacity onPress={handleClearHistory}>
                <Text style={styles.clearText}>Clear All</Text>
              </TouchableOpacity>
            </View>

            {history.map((item, index) => (
              <HistoryItem key={item.id || index} item={item} index={index} />
            ))}
          </>
        )}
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
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
    paddingTop: 100,
  },
  emptyEmoji: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 12,
  },
  emptyText: {
    fontSize: 16,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 24,
  },
  emptyButton: {
    minWidth: 200,
  },
  statsCard: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 8,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  statsTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 16,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  listHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  listTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },
  clearText: {
    fontSize: 14,
    color: colors.danger,
    fontWeight: '600',
  },
  historyItem: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 12,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  historyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  stageBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  stageText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.white,
  },
  dateText: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  historyContent: {
    flexDirection: 'row',
  },
  riskContainer: {
    alignItems: 'center',
    paddingRight: 16,
    borderRightWidth: 1,
    borderRightColor: colors.border,
    marginRight: 16,
  },
  riskLabel: {
    fontSize: 12,
    color: colors.textSecondary,
    marginBottom: 4,
  },
  riskScore: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  riskLevel: {
    fontSize: 12,
    fontWeight: '600',
  },
  detailsContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  detailsText: {
    fontSize: 14,
    color: colors.text,
    marginBottom: 8,
    lineHeight: 20,
  },
  viewDetails: {
    fontSize: 12,
    color: colors.primary,
    fontWeight: '600',
  },
});

export default HistoryScreen;

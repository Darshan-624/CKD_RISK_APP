/**
 * CKD Input Screen
 * Form to collect 8 clinical attributes for CKD prediction
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
  TouchableOpacity,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Header from '../components/Header';
import InputField from '../components/InputField';
import Button from '../components/Button';
import LoadingSpinner from '../components/LoadingSpinner';
import colors from '../styles/colors';
import { ROUTES, CKD_FIELDS } from '../utils/constants';
import { validateCKDInputs } from '../utils/validation';
import { getCKDPrediction } from '../services/api';
import { addPredictionToHistory } from '../services/storage';

const CKDInputScreen = () => {
  const navigation = useNavigation();
  const [loading, setLoading] = useState(false);
  const [inputs, setInputs] = useState({
    age: '',
    gender: '',
    bloodPressure: '',
    serumCreatinine: '',
    bloodUrea: '',
    bloodGlucose: '',
    albumin: '',
    hemoglobin: '',
  });
  const [errors, setErrors] = useState({});
  const [showGenderPicker, setShowGenderPicker] = useState(false);

  const updateInput = (field, value) => {
    setInputs(prev => ({ ...prev, [field]: value }));
    // Clear error when user types
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const selectGender = (gender) => {
    updateInput('gender', gender);
    setShowGenderPicker(false);
  };

  const handleSubmit = async () => {
    // Validate all inputs
    const validation = validateCKDInputs(inputs);
    
    if (!validation.isValid) {
      setErrors(validation.errors);
      Alert.alert('Validation Error', 'Please fill all fields correctly');
      return;
    }

    setErrors({});
    setLoading(true);

    try {
      // Call prediction API
      const result = await getCKDPrediction(inputs);

      if (result.success) {
        // Save to history
        await addPredictionToHistory({
          ...result.data,
          inputs,
        });

        // Navigate to result screen
        navigation.navigate(ROUTES.PREDICTION_RESULT, {
          prediction: result.data,
          inputs,
        });
      } else {
        Alert.alert('Prediction Failed', result.error || 'Unable to get prediction');
      }
    } catch (error) {
      Alert.alert('Error', 'An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Header title="CKD Risk Assessment" />
      
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.flex}
      >
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.instructionsCard}>
            <Text style={styles.instructionsTitle}>📋 Instructions</Text>
            <Text style={styles.instructionsText}>
              Please enter your latest clinical test results. All fields are required for accurate prediction.
            </Text>
          </View>

          <View style={styles.form}>
            <Text style={styles.sectionTitle}>Personal Information</Text>
            
            <InputField
              label={CKD_FIELDS.age.label}
              value={inputs.age}
              onChangeText={(value) => updateInput('age', value)}
              placeholder={CKD_FIELDS.age.placeholder}
              keyboardType={CKD_FIELDS.age.keyboardType}
              error={errors.age}
              hint={`${CKD_FIELDS.age.unit} (${CKD_FIELDS.age.min}-${CKD_FIELDS.age.max})`}
            />

            <Text style={styles.label}>{CKD_FIELDS.gender.label}</Text>
            <TouchableOpacity
              style={[styles.genderButton, errors.gender && styles.inputError]}
              onPress={() => setShowGenderPicker(!showGenderPicker)}
            >
              <Text style={[styles.genderButtonText, !inputs.gender && styles.placeholder]}>
                {inputs.gender || CKD_FIELDS.gender.placeholder}
              </Text>
              <Text style={styles.arrow}>▼</Text>
            </TouchableOpacity>
            {errors.gender && <Text style={styles.error}>{errors.gender}</Text>}

            {showGenderPicker && (
              <View style={styles.genderPicker}>
                {CKD_FIELDS.gender.options.map((gender) => (
                  <TouchableOpacity
                    key={gender}
                    style={styles.genderOption}
                    onPress={() => selectGender(gender)}
                  >
                    <Text style={styles.genderOptionText}>{gender}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}

            <Text style={styles.sectionTitle}>Clinical Parameters</Text>

            <InputField
              label={CKD_FIELDS.bloodPressure.label}
              value={inputs.bloodPressure}
              onChangeText={(value) => updateInput('bloodPressure', value)}
              placeholder={CKD_FIELDS.bloodPressure.placeholder}
              keyboardType={CKD_FIELDS.bloodPressure.keyboardType}
              error={errors.bloodPressure}
              hint={CKD_FIELDS.bloodPressure.hint}
            />

            <InputField
              label={CKD_FIELDS.serumCreatinine.label}
              value={inputs.serumCreatinine}
              onChangeText={(value) => updateInput('serumCreatinine', value)}
              placeholder={CKD_FIELDS.serumCreatinine.placeholder}
              keyboardType={CKD_FIELDS.serumCreatinine.keyboardType}
              error={errors.serumCreatinine}
              hint={CKD_FIELDS.serumCreatinine.hint}
            />

            <InputField
              label={CKD_FIELDS.bloodUrea.label}
              value={inputs.bloodUrea}
              onChangeText={(value) => updateInput('bloodUrea', value)}
              placeholder={CKD_FIELDS.bloodUrea.placeholder}
              keyboardType={CKD_FIELDS.bloodUrea.keyboardType}
              error={errors.bloodUrea}
              hint={CKD_FIELDS.bloodUrea.hint}
            />

            <InputField
              label={CKD_FIELDS.bloodGlucose.label}
              value={inputs.bloodGlucose}
              onChangeText={(value) => updateInput('bloodGlucose', value)}
              placeholder={CKD_FIELDS.bloodGlucose.placeholder}
              keyboardType={CKD_FIELDS.bloodGlucose.keyboardType}
              error={errors.bloodGlucose}
              hint={CKD_FIELDS.bloodGlucose.hint}
            />

            <InputField
              label={CKD_FIELDS.albumin.label}
              value={inputs.albumin}
              onChangeText={(value) => updateInput('albumin', value)}
              placeholder={CKD_FIELDS.albumin.placeholder}
              keyboardType={CKD_FIELDS.albumin.keyboardType}
              error={errors.albumin}
              hint={CKD_FIELDS.albumin.hint}
            />

            <InputField
              label={CKD_FIELDS.hemoglobin.label}
              value={inputs.hemoglobin}
              onChangeText={(value) => updateInput('hemoglobin', value)}
              placeholder={CKD_FIELDS.hemoglobin.placeholder}
              keyboardType={CKD_FIELDS.hemoglobin.keyboardType}
              error={errors.hemoglobin}
              hint={CKD_FIELDS.hemoglobin.hint}
            />
          </View>

          <Button
            title="Get Prediction"
            onPress={handleSubmit}
            loading={loading}
            style={styles.submitButton}
          />
        </ScrollView>
      </KeyboardAvoidingView>

      {loading && <LoadingSpinner message="Analyzing your data..." />}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  flex: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 32,
  },
  instructionsCard: {
    backgroundColor: colors.info + '15',
    borderLeftWidth: 4,
    borderLeftColor: colors.info,
    borderRadius: 8,
    padding: 16,
    marginBottom: 24,
  },
  instructionsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 8,
  },
  instructionsText: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 20,
  },
  form: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginTop: 16,
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 6,
  },
  genderButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  genderButtonText: {
    fontSize: 16,
    color: colors.text,
  },
  placeholder: {
    color: colors.textLight,
  },
  arrow: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  inputError: {
    borderColor: colors.danger,
  },
  error: {
    fontSize: 12,
    color: colors.danger,
    marginTop: -12,
    marginBottom: 16,
  },
  genderPicker: {
    backgroundColor: colors.white,
    borderRadius: 8,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  genderOption: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  genderOptionText: {
    fontSize: 16,
    color: colors.text,
  },
  submitButton: {
    marginHorizontal: 16,
    marginBottom: 16,
  },
});

export default CKDInputScreen;

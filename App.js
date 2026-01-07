/**
 * CKD Risk Assessment App
 * Mobile Application for Self-Assessment and Stage-wise Prediction 
 * of Chronic Kidney Disease using Explainable AI
 *
 * @format
 */

import React from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AppNavigator from './src/navigation/AppNavigator';

function App() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" backgroundColor="#2C7BB6" />
      <AppNavigator />
    </SafeAreaProvider>
  );
}

export default App;

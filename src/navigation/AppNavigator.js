/**
 * App Navigator
 * Central navigation configuration for the application
 */

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ROUTES } from '../utils/constants';

// Import screens
import SplashScreen from '../screens/SplashScreen';
import LoginScreen from '../screens/auth/LoginScreen';
import RegisterScreen from '../screens/auth/RegisterScreen';
import HomeScreen from '../screens/HomeScreen';
import CKDInputScreen from '../screens/CKDInputScreen';
import PredictionResultScreen from '../screens/PredictionResultScreen';
import ShapExplanationScreen from '../screens/ShapExplanationScreen';
import HistoryScreen from '../screens/HistoryScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Stack = createNativeStackNavigator();

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName={ROUTES.SPLASH}
        screenOptions={{
          headerShown: false,
          animation: 'slide_from_right',
        }}
      >
        {/* Splash Screen */}
        <Stack.Screen
          name={ROUTES.SPLASH}
          component={SplashScreen}
          options={{ animation: 'fade' }}
        />

        {/* Authentication Screens */}
        <Stack.Screen
          name={ROUTES.LOGIN}
          component={LoginScreen}
          options={{ animation: 'fade' }}
        />
        <Stack.Screen
          name={ROUTES.REGISTER}
          component={RegisterScreen}
        />

        {/* Main App Screens */}
        <Stack.Screen
          name={ROUTES.HOME}
          component={HomeScreen}
          options={{ animation: 'fade' }}
        />
        <Stack.Screen
          name={ROUTES.CKD_INPUT}
          component={CKDInputScreen}
        />
        <Stack.Screen
          name={ROUTES.PREDICTION_RESULT}
          component={PredictionResultScreen}
        />
        <Stack.Screen
          name={ROUTES.SHAP_EXPLANATION}
          component={ShapExplanationScreen}
        />
        <Stack.Screen
          name={ROUTES.HISTORY}
          component={HistoryScreen}
        />
        <Stack.Screen
          name={ROUTES.PROFILE}
          component={ProfileScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;

import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import AmbientCanvas from '../screens/AmbientCanvas';
import LoginScreen from '../screens/Auth/LoginScreen';
import ForgotPasswordScreen from '../screens/Auth/ForgotPasswordScreen';
import SignupScreen from '../screens/Auth/SignupScreen';
import Composer from '../screens/Composer';
import DetailPane from '../screens/DetailPane';
import FaceScan from '../screens/FaceScan';
import Onboarding from '../screens/Onboarding/OnboardingRoot';
import Profile from '../screens/Profile';
import Settings from '../screens/Settings';

import AnalysisResults from '../screens/AnalysisResults';
import Recommendations from '../screens/Recommendations';
import RoutineManager from '../screens/RoutineManager';
import Insights from '../screens/Insights';

export type RootStackParamList = {
  Login: undefined;
  ForgotPassword: undefined;
  Signup: undefined;
  Canvas: undefined;
  Detail: { id: string } | undefined;
  Composer: undefined;
  Onboarding: undefined;
  Profile: undefined;
  Settings: undefined;
  FaceScan: undefined;
  AnalysisResults: undefined;
  Recommendations: undefined;
  RoutineManager: undefined;
  Insights: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export const RootNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      initialRouteName="Login"
      screenOptions={{
        headerShown: false,
        animation: 'fade'
      }}
    >
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
      <Stack.Screen name="Signup" component={SignupScreen} />
      <Stack.Screen name="Canvas" component={AmbientCanvas} />
      <Stack.Screen name="Detail" component={DetailPane} />
      <Stack.Screen name="Composer" component={Composer} options={{ presentation: 'modal' }} />
      <Stack.Screen name="Onboarding" component={Onboarding} />
      <Stack.Screen name="Profile" component={Profile} />
      <Stack.Screen name="Settings" component={Settings} />
      <Stack.Screen name="FaceScan" component={FaceScan} options={{ presentation: 'fullScreenModal' }} />
      <Stack.Screen name="AnalysisResults" component={AnalysisResults} />
      <Stack.Screen name="Recommendations" component={Recommendations} />
      <Stack.Screen name="RoutineManager" component={RoutineManager} />
      <Stack.Screen name="Insights" component={Insights} />
    </Stack.Navigator>
  );
};
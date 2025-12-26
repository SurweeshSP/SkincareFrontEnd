import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Composer from '../screens/Composer';
import OnboardingRoot from '../screens/Onboarding/OnboardingRoot';
import { RouteProp } from '@react-navigation/native';

export type ModalStackParamList = {
  Composer: undefined;
  Onboarding: undefined;
};

const Stack = createNativeStackNavigator<ModalStackParamList>();

const ModalStack: React.FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        presentation: 'modal',
        gestureEnabled: true,
      }}
    >
      <Stack.Screen name="Composer" component={Composer} />
      <Stack.Screen name="Onboarding" component={OnboardingRoot} />
    </Stack.Navigator>
  );
};

export default ModalStack;
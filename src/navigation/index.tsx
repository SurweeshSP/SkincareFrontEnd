import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import AmbientCanvas from '../screens/AmbientCanvas';
import DetailPane from '../screens/DetailPane';

export type RootStackParamList = {
  Canvas: undefined;
  Detail: { id: string } | undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export const RootNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      initialRouteName="Canvas"
      screenOptions={{
        headerShown: false,
        animation: 'fade'
      }}
    >
      <Stack.Screen name="Canvas" component={AmbientCanvas} />
      <Stack.Screen name="Detail" component={DetailPane} />
    </Stack.Navigator>
  );
};
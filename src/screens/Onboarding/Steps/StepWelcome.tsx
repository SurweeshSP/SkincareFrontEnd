import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import GlassCard from '../../../components/GlassCard';
import { Colors } from '../../../theme';
import { useNavigation } from '@react-navigation/native';

const StepWelcome: React.FC = () => {
  const nav = useNavigation();
  return (
    <GlassCard style={{ padding: 24 }}>
      <Text style={{ color: '#FFF', fontSize: 26, fontWeight: '700' }}>Welcome</Text>
      <Text style={{ color: 'rgba(255,255,255,0.7)', marginTop: 12 }}>
        This app responds to your daily rhythm. Your canvas will adapt over time.
      </Text>

      <TouchableOpacity onPress={() => nav.goBack()} style={{ marginTop: 18, alignSelf: 'flex-end' }}>
        <Text style={{ color: Colors.accentCyan, fontWeight: '700' }}>Get started</Text>
      </TouchableOpacity>
    </GlassCard>
  );
};

export default StepWelcome;
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import GlassCard from './GlassCard';
import { Typography } from '../theme';

const MetricTile: React.FC<{ title: string; value: string | number; subtitle?: string }> = ({ title, value, subtitle }) => {
  return (
    <GlassCard style={styles.card}>
      <Text style={{ color: '#FFF', fontWeight: '700' }}>{title}</Text>
      <Text style={{ color: '#FFF', fontSize: 22, marginTop: 6 }}>{value}</Text>
      {subtitle ? <Text style={{ color: 'rgba(255,255,255,0.7)', marginTop: 6 }}>{subtitle}</Text> : null}
    </GlassCard>
  );
};

const styles = StyleSheet.create({
  card: {
    padding: 12,
    marginVertical: 8,
  },
});

export default MetricTile;
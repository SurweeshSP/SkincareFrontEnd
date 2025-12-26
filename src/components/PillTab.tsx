import React from 'react';
import { Pressable, Text, StyleSheet } from 'react-native';
import { Layout, Typography } from '../theme';

const PillTab: React.FC<{ label: string; active?: boolean; onPress?: () => void }> = ({ label, active, onPress }) => {
  return (
    <Pressable onPress={onPress} style={[styles.pill, active && styles.active]}>
      <Text style={[styles.label, active && styles.labelActive]}>{label}</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  pill: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: Layout.radiusLarge,
    backgroundColor: 'rgba(255,255,255,0.03)',
  },
  active: {
    backgroundColor: '#5FEED2',
  },
  label: {
    color: 'rgba(255,255,255,0.86)',
    fontSize: Typography.label.fontSize,
    fontWeight: '600',
  },
  labelActive: {
    color: '#081018',
  },
});

export default PillTab;
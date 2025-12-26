import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Pressable, StyleSheet, Text, ViewStyle } from 'react-native';
import { Layout, Typography } from '../theme';

type Props = {
  label: string;
  onPress?: () => void;
  compact?: boolean;
  variant?: 'primary' | 'ghost';
  style?: ViewStyle;
};

const GradientButton: React.FC<Props> = ({ label, onPress, compact, variant = 'primary', style }) => {
  if (variant === 'ghost') {
    return (
      <Pressable onPress={onPress} style={[styles.ghost, style]}>
        <Text style={styles.ghostLabel}>{label}</Text>
      </Pressable>
    );
  }

  return (
    <Pressable onPress={onPress} style={[styles.wrap, compact && styles.compact, style]}>
      <LinearGradient
        colors={['#5FEED2', '#BDA7FF']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.gradient}
      >
        <Text style={styles.label}>{label}</Text>
      </LinearGradient>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  wrap: {
    borderRadius: Layout.radiusLarge,
    overflow: 'hidden',
    alignSelf: 'stretch',
  },
  compact: {
    paddingVertical: 6,
  },
  gradient: {
    paddingVertical: 14,
    paddingHorizontal: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    color: '#081018',
    fontWeight: '700',
    fontSize: Typography.body.fontSize,
  },
  ghost: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: Layout.radiusLarge,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ghostLabel: {
    color: 'rgba(255,255,255,0.9)',
    fontWeight: '600',
  },
});

export default GradientButton;
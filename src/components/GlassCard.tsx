import React from 'react';
import { View, StyleSheet, ViewStyle, Platform } from 'react-native';
import { Layout, Colors } from '../theme';

/*
GlassCard
- Cross-platform frosted card. Swap in BlurView on iOS for native blur.
*/
type Props = {
  style?: ViewStyle | ViewStyle[];
  children?: React.ReactNode;
  tint?: 'light' | 'dark';
};

const GlassCard: React.FC<Props> = ({ style, children, tint = 'dark' }) => {
  const bg = tint === 'dark' ? Colors.glassTintDark : Colors.glassTintLight;
  return <View style={[styles.card, { backgroundColor: bg }, style]}>{children}</View>;
};

const styles = StyleSheet.create({
  card: {
    borderRadius: Layout.radiusLarge,
    padding: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.06,
    shadowRadius: 20,
    elevation: 6,
    overflow: Platform.OS === 'android' ? 'hidden' : 'visible'
  }
});

export default GlassCard;
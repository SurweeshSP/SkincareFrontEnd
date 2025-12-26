import React from 'react';
import { View, Animated, StyleSheet } from 'react-native';
import { Layout } from '../theme';

/*
SkeletonTile
- Subtle shimmer skeleton for loading states (no spinner)
*/
export const SkeletonTile: React.FC<{ width?: number | string; height?: number }> = ({ width = '100%', height = 18 }) => {
  const anim = React.useRef(new Animated.Value(0)).current;
  React.useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(anim, { toValue: 1, duration: 900, useNativeDriver: true }),
        Animated.timing(anim, { toValue: 0, duration: 900, useNativeDriver: true }),
      ])
    ).start();
  }, []);
  const translate = anim.interpolate({ inputRange: [0, 1], outputRange: [-20, 20] });
  return (
    <View style={[styles.base, { width, height }]}>
      <Animated.View style={[styles.shimmer, { transform: [{ translateX: translate }] }]} />
    </View>
  );
};

const styles = StyleSheet.create({
  base: {
    backgroundColor: 'rgba(255,255,255,0.02)',
    overflow: 'hidden',
    borderRadius: Layout.radiusLarge,
  },
  shimmer: {
    position: 'absolute',
    left: -40,
    top: 0,
    bottom: 0,
    width: 40,
    backgroundColor: 'rgba(255,255,255,0.04)',
  },
});
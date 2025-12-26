import React from 'react';
import { View, StyleSheet } from 'react-native';
import Animated, { useSharedValue, withRepeat, withTiming, useAnimatedStyle, interpolate } from 'react-native-reanimated';
import { Colors } from '../theme';

/*
AiThinking - organic, non-linear motion that suggests "thinking" without literal dots
- Soft blob that breathes and drifts; color subtly shifts between accents
- Accepts small or large size
*/
export const AiThinking: React.FC<{ size?: number }> = ({ size = 56 }) => {
  const t = useSharedValue(0);
  t.value = withRepeat(withTiming(1, { duration: 1800 }), -1, true);

  const s = useAnimatedStyle(() => {
    const scale = 0.9 + 0.12 * Math.sin(t.value * Math.PI * 2);
    const rotate = `${interpolate(t.value, [0, 1], [0, 8])}deg`;
    const opacity = interpolate(t.value, [0, 0.5, 1], [0.85, 0.95, 0.85]);
    return {
      transform: [{ scale }, { rotate }],
      opacity,
      backgroundColor: `rgba(95, 238, 210, ${0.12 + 0.06 * Math.sin(t.value * Math.PI * 2)})`,
      borderRadius: size * 0.6,
      width: size,
      height: size,
      shadowOpacity: 0.14,
      shadowRadius: 14 * scale,
    };
  });

  return <Animated.View style={[styles.blob, s]} />;
};

const styles = StyleSheet.create({
  blob: {
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
  },
});
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { G, Defs, LinearGradient, Stop, Circle } from 'react-native-svg';
import Animated, { useDerivedValue, withTiming, useAnimatedProps } from 'react-native-reanimated';
import { Colors, Typography, Motion } from '../theme';

/*
CircularScore
- Animated, friendly numeric score visualized as a circular progress ring
- Uses subtle gradient stroke and soft glow
*/
const AnimatedCircle = Animated.createAnimatedComponent(Circle);

type Props = {
  size?: number;
  value: number; // 0-100
  label?: string;
};

export const CircularScore: React.FC<Props> = ({ size = 120, value, label }) => {
  const stroke = 10;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;

  const progress = useDerivedValue(() => withTiming(Math.max(0, Math.min(100, value)) / 100, { duration: Motion.durationMed }));

  const animatedProps = useAnimatedProps(() => {
    const dash = circumference * (1 - progress.value);
    return {
      strokeDashoffset: dash,
    } as any;
  });

  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <Defs>
          <LinearGradient id="g" x1="0%" y1="0%" x2="100%" y2="0%">
            <Stop offset="0%" stopColor={Colors.accentCyan} stopOpacity="0.95" />
            <Stop offset="100%" stopColor={Colors.accentLav} stopOpacity="0.95" />
          </LinearGradient>
        </Defs>
        <G rotation="-90" origin={`${size / 2}, ${size / 2}`}>
          <Circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="rgba(255,255,255,0.04)"
            strokeWidth={stroke}
            fill="transparent"
          />
          <AnimatedCircle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="url(#g)"
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={circumference}
            animatedProps={animatedProps}
            fill="transparent"
          />
        </G>
      </Svg>

      <View style={styles.centerLabel}>
        <Text style={[Typography.monoNumber, { color: '#FFFFFF', fontSize: 22 }]}>{Math.round(value)}</Text>
        {label ? <Text style={{ color: 'rgba(255,255,255,0.7)', fontSize: 12 }}>{label}</Text> : null}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  centerLabel: { position: 'absolute', alignItems: 'center', justifyContent: 'center' },
});
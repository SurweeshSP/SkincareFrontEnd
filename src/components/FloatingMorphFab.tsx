import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { useTimelineStore } from '../store/useTimelineStore';
import { Colors, Motion } from '../theme';
import { AiThinking } from './AiThinking';

type Props = {
  mode?: 'idle' | 'active' | 'thinking';
  label?: string;
  onPress?: () => void;
};

const FloatingMorphFab: React.FC<Props> = ({ mode = 'idle', label = 'Start', onPress }) => {
  const prog = useSharedValue(mode === 'active' ? 1 : 0);
  React.useEffect(() => {
    prog.value = withSpring(mode === 'active' ? 1 : 0, { damping: Motion.spring.damping, stiffness: Motion.spring.stiffness });
  }, [mode]);

  const style = useAnimatedStyle(() => ({
    width: 56 + prog.value * 120,
    borderRadius: 56 / 2 - prog.value * 8,
    backgroundColor: prog.value > 0.5 ? Colors.accentCyan : 'rgba(255,255,255,0.06)',
    transform: [{ translateY: mode === 'thinking' ? -6 : 0 }]
  }));

  const { focusedId } = useTimelineStore();

  return (
    <Animated.View style={[styles.wrap, style]}>
      <TouchableOpacity onPress={onPress} style={styles.touch}>
        {mode === 'thinking' ? <AiThinking size={36} /> : <Text style={{ color: '#081018', fontWeight: '700' }}>{focusedId ? 'Open' : '+'}</Text>}
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  wrap: {
    position: 'absolute',
    right: 20,
    bottom: 28,
    height: 56,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 18,
    elevation: 16,
    justifyContent: 'center'
  },
  touch: {
    flex: 1,
    paddingHorizontal: 16,
    justifyContent: 'center',
    alignItems: 'center'
  }
});

export default FloatingMorphFab;
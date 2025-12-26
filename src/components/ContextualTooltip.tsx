import React from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { Layout, Typography } from '../theme';

const ContextualTooltip: React.FC<{ text: string; visible: boolean }> = ({ text, visible }) => {
  const anim = React.useRef(new Animated.Value(0)).current;
  React.useEffect(() => {
    Animated.timing(anim, { toValue: visible ? 1 : 0, duration: 220, useNativeDriver: true }).start();
  }, [visible]);

  return (
    <Animated.View
      pointerEvents={visible ? 'auto' : 'none'}
      style={[
        styles.bubble,
        {
          opacity: anim,
          transform: [{ translateY: anim.interpolate({ inputRange: [0, 1], outputRange: [6, 0] }) }]
        }
      ]}
    >
      <Text style={{ color: '#FFFFFF', fontSize: Typography.label.fontSize }}>{text}</Text>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  bubble: {
    padding: 10,
    borderRadius: Layout.radiusLarge,
    backgroundColor: 'rgba(255,255,255,0.06)',
    shadowOpacity: 0.06,
    shadowRadius: 12
  }
});

export default ContextualTooltip;
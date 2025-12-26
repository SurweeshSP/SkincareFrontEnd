import React, { useRef } from 'react';
import { Dimensions, PanResponder, Animated as RNAnimated, StyleSheet, Text, View } from 'react-native';
import { Typography } from '../theme';
import GlassCard from './GlassCard';

type Props = {
  title: string;
  subtitle?: string;
  onArchive?: () => void;
};

const SwipeableInsight: React.FC<Props> = ({ title, subtitle, onArchive }) => {
  const translate = useRef(new RNAnimated.Value(0)).current;
  const width = Dimensions.get('window').width;

  const pan = PanResponder.create({
    onMoveShouldSetPanResponder: (_, gs) => Math.abs(gs.dx) > 6,
    onPanResponderMove: (_, gs) => translate.setValue(gs.dx),
    onPanResponderRelease: (_, gs) => {
      if (gs.dx < -width * 0.25) {
        RNAnimated.timing(translate, { toValue: -width, duration: 240, useNativeDriver: true }).start(() => {
          onArchive && onArchive();
        });
      } else {
        RNAnimated.spring(translate, { toValue: 0, bounciness: 6, useNativeDriver: true }).start();
      }
    }
  });

  const rStyle = { transform: [{ translateX: translate }] };

  return (
    <View style={{ marginVertical: 8 }}>
      <RNAnimated.View style={[rStyle]}>
        <GlassCard style={styles.card}>
          <Text style={{ color: '#FFFFFF', fontWeight: '700', fontSize: Typography.heading.fontSize }}>{title}</Text>
          {subtitle ? <Text style={{ color: 'rgba(255,255,255,0.7)', marginTop: 6 }}>{subtitle}</Text> : null}
        </GlassCard>
      </RNAnimated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    minHeight: 86,
    justifyContent: 'center'
  }
});

export default SwipeableInsight;
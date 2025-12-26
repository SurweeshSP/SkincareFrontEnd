import { useNavigation, NavigationProp } from '@react-navigation/native';
import React, { useEffect } from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import FloatingMorphFab from '../components/FloatingMorphFab';
import GlassCard from '../components/GlassCard';
import SwipeableInsight from '../components/SwipeableInsight';
import TimelineProgress from '../components/TimelineProgress';
import { useTimelineStore } from '../store/useTimelineStore';
import { Colors, Layout } from '../theme';

type RootStackParamList = {
  Detail: { id: string };
};

const AmbientCanvas: React.FC = () => {
  const nav = useNavigation<NavigationProp<RootStackParamList>>();
  const { setNodes, focusNode, focusedId } = useTimelineStore();

  useEffect(() => {
    // seed nodes (in real app this comes from API)
    setNodes([
      { id: 'a', title: 'Sleep Score', score: 82, timeLabel: '7h 12m' },
      { id: 'b', title: 'Morning Rhythm', score: 71, timeLabel: 'AM' },
      { id: 'c', title: 'Focus Index', score: 64, timeLabel: 'Now' },
      { id: 'd', title: 'Recovery', score: 90, timeLabel: '24h' },
    ]);
  }, []);

  return (
    <SafeAreaView style={styles.root}>
      <View style={{ paddingHorizontal: Layout.spacing.md, marginTop: 18 }}>
        <Text style={{ color: '#FFF', fontSize: 28, fontWeight: '700' }}>Your Ambient Canvas</Text>
        <Text style={{ color: 'rgba(255,255,255,0.7)', marginTop: 6 }}>A moment-by-moment view that adapts to your rhythm</Text>
      </View>

      <View style={{ marginTop: 18 }}>
        <TimelineProgress />
      </View>

      <View style={{ paddingHorizontal: Layout.spacing.md, marginTop: 20 }}>
        <GlassCard style={{ padding: 16 }}>
          <Text style={{ color: '#FFF', fontWeight: '700', fontSize: 18 }}>Insights</Text>
          <SwipeableInsight title="You slept 20m longer than usual" subtitle="Consistent wake time maintained" />
          <SwipeableInsight title="Evening calm improved" subtitle="Breathed for 10 minutes" />
        </GlassCard>
      </View>

      <FloatingMorphFab
        mode={focusedId ? 'active' : 'idle'}
        label={focusedId ? 'Inspect' : 'Log'}
        onPress={() => {
          if (focusedId) {
            // navigate to detail
            nav.navigate('Detail', { id: focusedId });
          } else {
            focusNode('c'); // gentle discovery: focus the 'Now' node
          }
        }}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.baseDark },
});

export default AmbientCanvas;
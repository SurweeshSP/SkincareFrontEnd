import React from 'react';
import { SafeAreaView, View, Text, FlatList, StyleSheet } from 'react-native';
import GlassCard from '../components/GlassCard';
import SwipeableInsight from '../components/SwipeableInsight';
import EmptyStateSmart from '../components/EmptyStateSmart';
import { useEffect } from 'react';
import { fetchInsights } from '../services/api';
import { Colors, Layout } from '../theme';

const Insights: React.FC = () => {
  const [insights, setInsights] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);

  useEffect(() => {
    let mounted = true;
    fetchInsights().then((r) => {
      if (!mounted) return;
      setInsights(r);
      setLoading(false);
    });
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={{ padding: Layout.spacing.md }}>
        <Text style={{ color: '#FFF', fontSize: 28, fontWeight: '700' }}>Insights</Text>
        <Text style={{ color: 'rgba(255,255,255,0.7)', marginTop: 6 }}>Tactical suggestions surfaced for you</Text>
      </View>

      <View style={{ paddingHorizontal: Layout.spacing.md, marginTop: 12 }}>
        <GlassCard>
          {loading ? (
            <EmptyStateSmart loading />
          ) : insights.length === 0 ? (
            <EmptyStateSmart title="No insights yet" subtitle="We’ll surface suggestions when there’s enough data." />
          ) : (
            <FlatList
              data={insights}
              keyExtractor={(i) => i.id}
              renderItem={({ item }) => <SwipeableInsight title={item.title} subtitle={item.detail} onArchive={() => {}} />}
            />
          )}
        </GlassCard>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.baseDark },
});

export default Insights;
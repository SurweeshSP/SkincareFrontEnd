import React from 'react';
import { SafeAreaView, View, Text, StyleSheet, FlatList } from 'react-native';
import GlassCard from '../components/GlassCard';
import MetricTile from '../components/MetricTile';
import { Colors, Layout } from '../theme';
import { fetchHistory } from '../services/api';

const History: React.FC = () => {
  const [history, setHistory] = React.useState<any[]>([]);
  React.useEffect(() => {
    fetchHistory().then(setHistory);
  }, []);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={{ padding: Layout.spacing.md }}>
        <Text style={{ color: '#FFF', fontSize: 28, fontWeight: '700' }}>History</Text>
        <Text style={{ color: 'rgba(255,255,255,0.7)', marginTop: 6 }}>A temporal archive of your moments</Text>
      </View>

      <View style={{ paddingHorizontal: Layout.spacing.md, marginTop: 12 }}>
        <GlassCard>
          <FlatList
            data={history}
            keyExtractor={(i) => i.id}
            renderItem={({ item }) => <MetricTile title={item.title} value={item.value} subtitle={item.date} />}
          />
        </GlassCard>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.baseDark },
});

export default History;
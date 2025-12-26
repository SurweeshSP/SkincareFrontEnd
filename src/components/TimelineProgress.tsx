import React from 'react';
import { View, Text, ScrollView, StyleSheet, Dimensions } from 'react-native';
import { CircularScore } from './CircularScore';
import { Layout, Typography } from '../theme';
import { useTimelineStore } from '../store/useTimelineStore';

type Node = { id: string; title: string; timeLabel?: string; score?: number };

const TimelineProgress: React.FC<{ nodes?: Node[] }> = ({ nodes: initialNodes }) => {
  const { nodes, setNodes, focusNode, focusedId } = useTimelineStore((s) => ({
    nodes: s.nodes,
    setNodes: s.setNodes,
    focusNode: s.focusNode,
    focusedId: s.focusedId
  }));

  React.useEffect(() => {
    if (initialNodes) setNodes(initialNodes);
  }, [initialNodes]);

  const width = Dimensions.get('window').width;
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
      {nodes.map((n, i) => {
        const size = 110 - (i % 3) * 8;
        const focused = focusedId === n.id;
        return (
          <View key={n.id} style={[styles.nodeWrap, { marginLeft: i === 0 ? Layout.spacing.md : 12 }]}>
            <View style={[styles.node, focused && { borderWidth: 1, borderColor: 'rgba(255,255,255,0.06)' }]}>
              {typeof n.score === 'number' ? <CircularScore size={size} value={n.score} label={n.timeLabel} /> : null}
              <Text style={styles.nodeTitle}>{n.title}</Text>
              <View style={{ marginTop: 8 }}>
                <Text
                  onPress={() => focusNode(n.id)}
                  style={{ color: 'rgba(255,255,255,0.68)', fontSize: Typography.label.fontSize }}
                >
                  Inspect
                </Text>
              </View>
            </View>
          </View>
        );
      })}
      <View style={{ width: width * 0.2 }} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  row: { alignItems: 'center' },
  nodeWrap: { padding: 8 },
  node: {
    minWidth: 140,
    minHeight: 160,
    padding: 12,
    backgroundColor: 'rgba(255,255,255,0.03)',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Layout.radiusXL
  },
  nodeTitle: {
    marginTop: 8,
    color: '#FFFFFF',
    fontSize: Typography.body.fontSize
  }
});

export default TimelineProgress;
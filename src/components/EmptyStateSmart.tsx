import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Layout } from '../theme';
import { SkeletonTile } from './SkeletonTile';

const EmptyStateSmart: React.FC<{ title?: string; subtitle?: string; loading?: boolean }> = ({ title, subtitle, loading }) => {
  if (loading) {
    return (
      <View style={{ padding: Layout.spacing.sm }}>
        <SkeletonTile height={20} width="60%" />
        <View style={{ height: 12 }} />
        <SkeletonTile height={14} width="80%" />
        <View style={{ height: 12 }} />
        <SkeletonTile height={14} width="40%" />
      </View>
    );
  }

  return (
    <View style={styles.wrap}>
      <Text style={styles.title}>{title ?? 'Nothing here yet'}</Text>
      {subtitle ? <Text style={styles.sub}>{subtitle}</Text> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  wrap: { padding: Layout.spacing.sm, alignItems: 'center' },
  title: { color: 'rgba(255,255,255,0.92)', fontWeight: '700', marginBottom: 6 },
  sub: { color: 'rgba(255,255,255,0.7)' },
});

export default EmptyStateSmart;
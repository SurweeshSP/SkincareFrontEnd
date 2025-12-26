import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Colors, Layout, Typography } from '../theme';

type TabItem = {
  id: string;
  label: string;
  onPress: () => void;
  active?: boolean;
};

const PillNav: React.FC<{ items: TabItem[] }> = ({ items }) => {
  return (
    <View style={styles.row}>
      {items.map((it) => (
        <Pressable key={it.id} onPress={it.onPress} style={[styles.pill, it.active && styles.active]}>
          <Text style={[styles.label, it.active && styles.labelActive]}>{it.label}</Text>
        </Pressable>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    padding: Layout.spacing.sm,
    gap: 8,
  },
  pill: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: Layout.radiusLarge,
    backgroundColor: 'rgba(255,255,255,0.03)',
  },
  active: {
    backgroundColor: Colors.accentCyan,
  },
  label: {
    color: 'rgba(255,255,255,0.84)',
    fontSize: Typography.label.fontSize,
    fontWeight: '600',
  },
  labelActive: {
    color: '#081018',
  },
});

export default PillNav;
import React from 'react';
import { SafeAreaView, View, Text, Switch, StyleSheet } from 'react-native';
import { Colors, Layout } from '../theme';
import { useThemeVariant } from '../hooks/useThemeVariant';

const Settings: React.FC = () => {
  const { dark, toggle } = useThemeVariant();

  return (
    <SafeAreaView style={styles.safe}>
      <View style={{ padding: Layout.spacing.md }}>
        <Text style={{ color: '#FFF', fontSize: 28, fontWeight: '700' }}>Settings</Text>
      </View>

      <View style={{ paddingHorizontal: Layout.spacing.md }}>
        <View style={{ padding: 16, backgroundColor: 'rgba(255,255,255,0.02)', borderRadius: 12 }}>
          <Text style={{ color: '#FFF', marginBottom: 8 }}>Appearance</Text>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <Text style={{ color: 'rgba(255,255,255,0.8)' }}>Dark mode</Text>
            <Switch value={dark} onValueChange={toggle} />
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.baseDark },
});

export default Settings;
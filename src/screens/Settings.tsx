import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { useThemeVariant } from '../hooks/useThemeVariant';
import { Colors, Layout } from '../theme';

const Settings: React.FC = () => {
  const { dark, toggle } = useThemeVariant();
  const [notify, setNotify] = React.useState(true);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView>
        <View style={{ padding: Layout.spacing.md }}>
          <Text style={{ color: '#FFF', fontSize: 28, fontWeight: '700' }}>Settings</Text>
        </View>

        <View style={{ paddingHorizontal: Layout.spacing.md, gap: 16 }}>
          {/* Preferences */}
          <View style={styles.section}>
            <Text style={styles.sectionHeader}>Preferences</Text>
            <View style={styles.row}>
              <Text style={styles.label}>Dark mode</Text>
              <Switch value={dark} onValueChange={toggle} />
            </View>
            <View style={[styles.row, { borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.05)' }]}>
              <Text style={styles.label}>Push Notifications</Text>
              <Switch value={notify} onValueChange={setNotify} />
            </View>
          </View>

          {/* Data & Privacy */}
          <View style={styles.section}>
            <Text style={styles.sectionHeader}>Data & Privacy</Text>
            <View style={styles.row}>
              <Text style={styles.label}>Export My Data</Text>
              <Text style={{ color: Colors.accentCyan }}>Export to Device</Text>
            </View>
          </View>

          {/* Account */}
          <View style={styles.section}>
            <Text style={[styles.sectionHeader, { color: Colors.danger }]}>Danger Zone</Text>
            <View style={styles.row}>
              <Text style={[styles.label, { color: Colors.danger }]}>Delete Account</Text>
              <Text style={{ color: Colors.danger }}>Proceed</Text>
            </View>
          </View>

          <Text style={{ textAlign: 'center', color: 'rgba(255,255,255,0.3)', marginTop: 20 }}>Version 1.0.0</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.baseDark },
  section: {
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderRadius: 16,
    padding: 16,
  },
  sectionHeader: {
    color: 'rgba(255,255,255,0.4)',
    fontSize: 12,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 12,
    fontWeight: '600',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  label: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 16,
  }
});

export default Settings;
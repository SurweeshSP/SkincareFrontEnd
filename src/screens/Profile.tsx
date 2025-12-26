import React from 'react';
import { SafeAreaView, View, Text, StyleSheet } from 'react-native';
import GlassCard from '../components/GlassCard';
import { Colors, Layout } from '../theme';

const Profile: React.FC = () => {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={{ padding: Layout.spacing.md }}>
        <Text style={{ color: '#FFF', fontSize: 28, fontWeight: '700' }}>Profile</Text>
        <Text style={{ color: 'rgba(255,255,255,0.7)', marginTop: 6 }}>Personalization and privacy</Text>
      </View>

      <View style={{ paddingHorizontal: Layout.spacing.md, marginTop: 12 }}>
        <GlassCard style={{ padding: 18 }}>
          <Text style={{ color: '#FFF', fontWeight: '700' }}>SurweeshSP</Text>
          <Text style={{ color: 'rgba(255,255,255,0.7)', marginTop: 8 }}>Premium member</Text>
        </GlassCard>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.baseDark },
});

export default Profile;
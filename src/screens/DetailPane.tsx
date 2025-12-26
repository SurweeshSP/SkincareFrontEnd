import React from 'react';
import { View, Text, SafeAreaView, StyleSheet, TouchableOpacity } from 'react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { RootStackParamList } from '../navigation';
import GlassCard from '../components/GlassCard';
import { CircularScore } from '../components/CircularScore';
import { Colors, Layout } from '../theme';
import GradientButton from '../components/GradientButton';

type DetailRoute = RouteProp<RootStackParamList, 'Detail'>;

const DetailPane: React.FC = () => {
  const route = useRoute<DetailRoute>();
  const nav = useNavigation();

  const id = route.params?.id ?? 'unknown';

  return (
    <SafeAreaView style={styles.root}>
      <View style={{ padding: Layout.spacing.md }}>
        <TouchableOpacity onPress={() => nav.goBack()}>
          <Text style={{ color: Colors.accentLav, marginBottom: 12 }}>Back</Text>
        </TouchableOpacity>

        <GlassCard style={{ padding: 20 }}>
          <Text style={{ color: '#FFF', fontSize: 18, fontWeight: '700', marginBottom: 8 }}>Detail — {id}</Text>
          <Text style={{ color: 'rgba(255,255,255,0.7)', marginBottom: 16 }}>An ambient reading and suggestions tailored to this moment.</Text>

          <View style={{ alignItems: 'center', marginVertical: 8 }}>
            <CircularScore size={140} value={78} label="Now" />
          </View>

          <View style={{ marginTop: 12 }}>
            <GradientButton label="Apply suggestion" onPress={() => {}} />
          </View>
        </GlassCard>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.baseDark }
});

export default DetailPane;
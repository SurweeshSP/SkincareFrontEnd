import React from 'react';
import { SafeAreaView, View, Text, TouchableOpacity, TextInput, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import GlassCard from '../components/GlassCard';
import GradientButton from '../components/GradientButton';
import { Layout, Colors } from '../theme';
import { useNavigation } from '@react-navigation/native';
import { useUiStore } from '../store/useUiStore';
import { useHaptics } from '../hooks/useHaptics';

/*
Composer
- Quick log composer presented as modal
- Morph target for FAB
*/
const Composer: React.FC = () => {
  const nav = useNavigation();
  const { setComposerOpen } = useUiStore();
  const [text, setText] = React.useState('');
  const { lightHaptic } = useHaptics();

  const close = () => {
    setComposerOpen(false);
    nav.goBack();
  };

  const submit = () => {
    lightHaptic();
    // In real app, send to API
    setText('');
    close();
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.root}>
        <View style={{ padding: Layout.spacing.md }}>
          <TouchableOpacity onPress={close}>
            <Text style={{ color: Colors.accentLav, marginBottom: 12 }}>Close</Text>
          </TouchableOpacity>

          <GlassCard style={{ padding: 14 }}>
            <Text style={{ color: '#FFF', fontSize: 18, fontWeight: '700' }}>Quick log</Text>
            <Text style={{ color: 'rgba(255,255,255,0.7)', marginTop: 8 }}>Record a mood, note or micro-action</Text>

            <TextInput
              value={text}
              onChangeText={setText}
              placeholder="How are you feeling?"
              placeholderTextColor="rgba(255,255,255,0.28)"
              style={styles.input}
              multiline
            />

            <View style={{ marginTop: 12 }}>
              <GradientButton label="Save" onPress={submit} />
            </View>
          </GlassCard>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.baseDark },
  root: { flex: 1 },
  input: {
    marginTop: 12,
    minHeight: 84,
    color: '#FFF',
    borderRadius: 12,
    padding: 12,
    backgroundColor: 'rgba(255,255,255,0.02)',
    textAlignVertical: 'top',
  },
});

export default Composer;
import React from 'react';
import { SafeAreaView, View, Text, StyleSheet } from 'react-native';
import AiThinking from '../components/AiThinking';
import CircularScore from '../components/CircularScore';
import { Colors } from '../theme';

const DevPlayground: React.FC = () => {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={{ padding: 20 }}>
        <Text style={{ color: '#FFF', fontSize: 22, fontWeight: '700' }}>Dev Playground</Text>
        <View style={{ marginTop: 18 }}>
          <AiThinking />
        </View>
        <View style={{ marginTop: 18 }}>
          <CircularScore value={72} />
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.baseDark },
});

export default DevPlayground;
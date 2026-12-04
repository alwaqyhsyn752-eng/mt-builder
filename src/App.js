import React from 'react';
import { SafeAreaView, Text, StyleSheet, View } from 'react-native';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>MikroTik Cinematic</Text>
        <Text style={styles.subtitle}>التطبيق يعمل بنجاح! 🎉</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0B0F19', justifyContent: 'center', alignItems: 'center' },
  card: { backgroundColor: '#151C2C', padding: 30, borderRadius: 15, borderWidth: 1, borderColor: '#00E5FF' },
  title: { fontSize: 24, fontWeight: 'bold', color: '#00E5FF', textAlign: 'center', marginBottom: 10 },
  subtitle: { fontSize: 16, color: '#FFF', textAlign: 'center' },
});

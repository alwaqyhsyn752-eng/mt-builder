import React, { useState } from 'react';
import { SafeAreaView, Text, View, StyleSheet, TextInput, TouchableOpacity, ScrollView } from 'react-native';

export default function App() {
  const [url, setUrl] = useState('http://192.168.1.1/login');
  
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.title}>MikroTik Pro</Text>
        <Text style={styles.subtitle}>النسخة المستقرة</Text>
        
        <View style={styles.card}>
          <Text style={styles.label}>رابط الشبكة:</Text>
          <TextInput style={styles.input} value={url} onChangeText={setUrl} />
          <TouchableOpacity style={styles.btn}>
            <Text style={styles.btnText}>🔍 تحقق</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0B0F19' },
  scroll: { padding: 20 },
  title: { fontSize: 28, color: '#00E5FF', textAlign: 'center', fontWeight: 'bold', marginTop: 20 },
  subtitle: { fontSize: 16, color: '#8892B0', textAlign: 'center', marginBottom: 30 },
  card: { backgroundColor: '#151C2C', padding: 15, borderRadius: 10 },
  label: { color: '#FFF', marginBottom: 5 },
  input: { backgroundColor: '#0B0F19', color: '#FFF', padding: 10, borderRadius: 8, marginBottom: 15 },
  btn: { backgroundColor: '#00E5FF', padding: 15, borderRadius: 8, alignItems: 'center' },
  btnText: { color: '#000', fontWeight: 'bold' },
});

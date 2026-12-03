import React, { useState } from 'react';
import { SafeAreaView, Text, View, StyleSheet, TextInput, TouchableOpacity, ScrollView, Slider } from 'react-native';

export default function App() {
  const [url, setUrl] = useState('http://192.168.1.1/login');
  const [logs, setLogs] = useState('جاهز للبدء - نسخة آمنة');
  const [parallel, setParallel] = useState(10);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.headerTitle}>MikroTik Cinematic</Text>
        <Text style={styles.headerSub}>نسخة مستقرة - Safe Mode</Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>① التحقق من الشبكة</Text>
          <TextInput style={styles.input} value={url} onChangeText={setUrl} />
          <TouchableOpacity style={styles.btnVerify} onPress={() => setLogs('تم التحقق من: ' + url)}>
            <Text style={styles.btnText}>🔍 تحقق</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>② إعدادات التخمين</Text>
          <TextInput style={styles.input} placeholder="البداية الثابتة" placeholderTextColor="#888" />
          <TextInput style={styles.input} placeholder="النهاية الثابتة" placeholderTextColor="#888" />
          <TextInput style={styles.input} placeholder="عدد الأرقام" placeholderTextColor="#888" />
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>③ التحكم</Text>
          <Text style={styles.sliderLabel}>التوازي: {parallel}</Text>
          <Slider style={styles.slider} minimumValue={1} maximumValue={20} step={1} value={parallel} onValueChange={setParallel} />
        </View>

        <TouchableOpacity style={styles.btnStart} onPress={() => setLogs('بدأ التخمين...')}>
          <Text style={styles.btnText}>▶ ابدأ</Text>
        </TouchableOpacity>

        <View style={styles.cardLog}>
          <Text style={styles.cardTitle}>📋 السجل</Text>
          <Text style={styles.logText}>{logs}</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0B0F19' },
  scroll: { padding: 15 },
  headerTitle: { fontSize: 26, fontWeight: 'bold', color: '#00E5FF', textAlign: 'center', marginTop: 10 },
  headerSub: { fontSize: 14, color: '#8892B0', textAlign: 'center', marginBottom: 20 },
  card: { backgroundColor: '#151C2C', padding: 15, borderRadius: 10, marginBottom: 15, borderWidth: 1, borderColor: '#233148' },
  cardTitle: { color: '#00E5FF', fontSize: 16, marginBottom: 10, fontWeight: 'bold' },
  input: { backgroundColor: '#0B0F19', color: '#FFF', padding: 10, borderRadius: 8, marginBottom: 10, borderWidth: 1, borderColor: '#233148' },
  btnVerify: { backgroundColor: '#00E5FF', padding: 12, borderRadius: 8, alignItems: 'center' },
  btnStart: { backgroundColor: '#00E676', padding: 15, borderRadius: 8, alignItems: 'center', marginBottom: 15 },
  btnText: { color: '#000', fontWeight: 'bold' },
  sliderLabel: { color: '#8892B0', marginBottom: 5 },
  slider: { width: '100%', height: 40 },
  cardLog: { backgroundColor: '#0B0F19', padding: 15, borderRadius: 10, borderWidth: 1, borderColor: '#233148' },
  logText: { color: '#64FFDA', fontFamily: 'monospace', marginTop: 10 },
});

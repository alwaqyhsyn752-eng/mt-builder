import React, { useState } from 'react';
import { SafeAreaView, Text, View, StyleSheet, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import Slider from '@react-native-community/slider';

export default function App() {
  const [url, setUrl] = useState('http://192.168.1.1/login');
  const [prefix, setPrefix] = useState('');
  const [suffix, setSuffix] = useState('');
  const [digits, setDigits] = useState('4');
  const [attempts, setAttempts] = useState('10000');
  const [allowed, setAllowed] = useState('');
  const [logs, setLogs] = useState('التطبيق جاهز للبدء...');
  const [isRunning, setIsRunning] = useState(false);
  const [parallel, setParallel] = useState(10);
  const [delay, setDelay] = useState(0.5);

  const handleStart = () => {
    setIsRunning(true);
    setLogs('جاري بدء التخمين... (هذه نسخة تجريبية للواجهة)');
    setTimeout(() => {
      setLogs('تم إيقاف المحاكاة. في النسخة النهائية سيتم الاتصال بالشبكة هنا.');
      setIsRunning(false);
    }, 3000);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        
        {/* العنوان */}
        <Text style={styles.headerTitle}>MikroTik Cinematic</Text>
        <Text style={styles.headerSub}>واجهة متقدمة لاكتشاف بوابات الميكروتيك</Text>

        {/* 1. التحقق من الشبكة */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>① التحقق من الشبكة</Text>
          <TextInput style={styles.input} value={url} onChangeText={setUrl} placeholder="رابط صفحة الدخول" placeholderTextColor="#666" />
          <View style={styles.row}>
            <TouchableOpacity style={[styles.btn, styles.btnPrimary]} onPress={() => setLogs('تم التحقق من الشبكة: ' + url)}>
              <Text style={styles.btnText}>🔍 تحقق</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.btn, styles.btnSecondary]} onPress={() => setLogs('جاري فتح المتصفح...')}>
              <Text style={styles.btnText}>🌐 دخول للصفحة</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* 2. إعدادات الكرت */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>② إعدادات نمط الكرت</Text>
          <TextInput style={styles.input} value={prefix} onChangeText={setPrefix} placeholder="البداية الثابتة (Prefix)" placeholderTextColor="#666" />
          <TextInput style={styles.input} value={suffix} onChangeText={setSuffix} placeholder="النهاية الثابتة (Suffix)" placeholderTextColor="#666" />
          <View style={styles.row}>
            <TextInput style={[styles.input, {flex:1, marginRight:8}]} value={digits} onChangeText={setDigits} placeholder="عدد الأرقام" keyboardType="numeric" placeholderTextColor="#666" />
            <TextInput style={[styles.input, {flex:1}]} value={attempts} onChangeText={setAttempts} placeholder="عدد المحاولات" keyboardType="numeric" placeholderTextColor="#666" />
          </View>
          <TextInput style={styles.input} value={allowed} onChangeText={setAllowed} placeholder="الأرقام المسموحة (مثال: 12345)" placeholderTextColor="#666" />
        </View>

        {/* 3. التحكم في الأداء */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>③ التحكم في الأداء</Text>
          <Text style={styles.sliderLabel}>التوازي (1 - 20): {parallel}</Text>
          <Slider style={styles.slider} minimumValue={1} maximumValue={20} step={1} value={parallel} onValueChange={setParallel} minimumTrackTintColor="#00E5FF" />
          
          <Text style={styles.sliderLabel}>الانتظار (0.1 - 2.0 ث): {delay.toFixed(1)}s</Text>
          <Slider style={styles.slider} minimumValue={0.1} maximumValue={2.0} step={0.1} value={delay} onValueChange={setDelay} minimumTrackTintColor="#00E5FF" />
        </View>

        {/* أزرار التحكم */}
        <View style={styles.row}>
          <TouchableOpacity style={[styles.btn, styles.btnStart]} onPress={handleStart} disabled={isRunning}>
            <Text style={styles.btnText}>▶ ابدأ</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.btn, styles.btnStop]} onPress={() => setLogs('تم الإيقاف')}>
            <Text style={styles.btnText}>⏸ إيقاف</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.btn, styles.btnRelax]} onPress={() => setLogs('تم تفعيل وضع الاسترخاء')}>
            <Text style={styles.btnText}>🧘 استرخاء</Text>
          </TouchableOpacity>
        </View>

        {/* الكرت الأخضر للنتائج */}
        <View style={styles.greenCard}>
          <Text style={styles.greenText}>🎫 الكرت الصحيح سيظهر هنا</Text>
        </View>

        {/* السجل */}
        <View style={styles.cardLog}>
          <Text style={styles.cardTitle}>📋 السجل والنتائج</Text>
          <Text style={styles.logText}>{logs}</Text>
        </View>

        {/* أدوات المطور */}
        <TouchableOpacity style={[styles.btn, styles.btnDev]} onPress={() => setLogs('أدوات المطور: الكوكيز، إلخ.')}>
          <Text style={styles.btnText}>🛠 أدوات المطور</Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0B0F19' },
  scroll: { padding: 15 },
  headerTitle: { fontSize: 28, fontWeight: 'bold', color: '#00E5FF', textAlign: 'center', marginTop: 10 },
  headerSub: { fontSize: 14, color: '#8892B0', textAlign: 'center', marginBottom: 20 },
  card: { backgroundColor: '#151C2C', padding: 15, borderRadius: 12, marginBottom: 15, borderWidth: 1, borderColor: '#233148' },
  cardTitle: { color: '#00E5FF', fontSize: 16, marginBottom: 12, fontWeight: 'bold' },
  input: { backgroundColor: '#0B0F19', color: '#FFF', padding: 12, borderRadius: 8, marginBottom: 10, borderWidth: 1, borderColor: '#233148' },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  btn: { padding: 12, borderRadius: 8, alignItems: 'center', flex: 1, marginHorizontal: 4 },
  btnPrimary: { backgroundColor: '#00E5FF' },
  btnSecondary: { backgroundColor: '#233148' },
  btnStart: { backgroundColor: '#00E676' },
  btnStop: { backgroundColor: '#FF1744' },
  btnRelax: { backgroundColor: '#651FFF' },
  btnDev: { backgroundColor: '#233148', marginTop: 10 },
  btnText: { color: '#000', fontWeight: 'bold', fontSize: 14 },
  sliderLabel: { color: '#8892B0', marginBottom: 5, marginTop: 5 },
  slider: { width: '100%', height: 40, marginBottom: 10 },
  greenCard: { backgroundColor: '#00E676', padding: 20, borderRadius: 12, alignItems: 'center', marginBottom: 15 },
  greenText: { color: '#000', fontWeight: 'bold', fontSize: 16 },
  cardLog: { backgroundColor: '#0B0F19', padding: 15, borderRadius: 12, marginBottom: 15, borderWidth: 1, borderColor: '#233148' },
  logText: { color: '#64FFDA', fontFamily: 'monospace', marginTop: 5, fontSize: 13, lineHeight: 20 },
});

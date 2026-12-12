// G:\wahano-driver\src\app\index.tsx
import { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, Image, StyleSheet,
  KeyboardAvoidingView, Platform, ScrollView, ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';

import { checkDriverMobile } from '../services/authService';

const BLUE = '#2563EB';
const STATIC_OTP = '123456'; // TEST ONLY: replace with the real OTP API later

export default function Login() {
  const router = useRouter();
  const [mobile, setMobile] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');
  const [driverName, setDriverName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Step 1: is this number a driver in our database, and not blocked?
  const getOtp = async () => {
    if (loading) return;

    if (!/^[6-9]\d{9}$/.test(mobile)) {
      setError('Enter a valid 10-digit mobile number');
      return;
    }

    setError('');
    setLoading(true);

    try {
      const result = await checkDriverMobile(mobile);
      setDriverName(result.name);
      setOtpSent(true); // only now the OTP is shown
    } catch (err) {
      setOtpSent(false);
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Step 2: check the OTP, then open the Welcome page
  const verify = () => {
    if (otp === STATIC_OTP) {
      router.replace({ pathname: '/welcome', params: { name: driverName } });
    } else {
      setError('Incorrect OTP. Please try again.');
    }
  };

  const changeNumber = () => {
    setOtpSent(false);
    setOtp('');
    setError('');
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled" bounces={false}>
        <LinearGradient colors={['#1E4FE0', '#4F7BF5', '#FFFFFF']} style={styles.hero}>
          <Image source={require('../../assets/images/logo.png')} style={styles.logo} resizeMode="contain" />
          <Image source={require('../../assets/images/car.png')} style={styles.car} resizeMode="contain" />
        </LinearGradient>

        <View style={styles.card}>
          <View style={styles.badge}><Text style={styles.badgeText}>DRIVER APP</Text></View>
          <Text style={styles.title}>Sign In / Sign Up</Text>
          <Text style={styles.subtitle}>Every ride builds your reputation.</Text>

          <View style={styles.inputWrap}>
            <Text style={styles.floatLabel}>Mobile number</Text>
            <Text style={styles.prefix}>+91</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter mobile number"
              placeholderTextColor="#6B7280"
              keyboardType="number-pad"
              maxLength={10}
              value={mobile}
              editable={!otpSent && !loading}
              onChangeText={(t) => {
                setMobile(t.replace(/\D/g, ''));
                setError('');
              }}
            />
          </View>

          {!otpSent ? (
            <>
              <Text style={styles.hint}>A verification code will be sent by SMS.</Text>
              <TouchableOpacity
                style={[styles.button, loading && styles.buttonDisabled]}
                onPress={getOtp}
                disabled={loading}
              >
                {loading ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <Text style={styles.buttonText}>Get OTP</Text>
                )}
              </TouchableOpacity>
            </>
          ) : (
            <>
              <View style={styles.otpBox}>
                <Text style={styles.otpLabel}>Your OTP (test mode)</Text>
                <Text style={styles.otpValue}>{STATIC_OTP}</Text>
              </View>
              <TextInput
                style={styles.otpInput}
                placeholder="Enter OTP"
                placeholderTextColor="#6B7280"
                keyboardType="number-pad"
                maxLength={6}
                value={otp}
                onChangeText={(t) => {
                  setOtp(t.replace(/\D/g, ''));
                  setError('');
                }}
              />
              <TouchableOpacity style={styles.button} onPress={verify}>
                <Text style={styles.buttonText}>Verify OTP</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={changeNumber}>
                <Text style={styles.link}>Change number</Text>
              </TouchableOpacity>
            </>
          )}

          {!!error && <Text style={styles.error}>{error}</Text>}

          <Text style={styles.terms}>
            By continuing, you agree to our{'\n'}
            <Text style={styles.link}>Terms & Conditions</Text> and <Text style={styles.link}>Privacy Policy</Text>
          </Text>
        </View>

        <View style={styles.footer}>
          <Text style={styles.help}>Need help getting started?</Text>
          <Text style={[styles.link, { fontSize: 14 }]}>Contact support</Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  hero: { height: 330, alignItems: 'center', paddingTop: 60 },
  logo: { width: 290, height: 110 },
  car: { width: 240, height: 110, marginTop: 20 },
  card: {
    backgroundColor: '#fff', marginHorizontal: 18, marginTop: -40, borderRadius: 28,
    padding: 22, alignItems: 'center', elevation: 6,
    shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 12, shadowOffset: { width: 0, height: 4 },
  },
  badge: { backgroundColor: '#E3ECFE', paddingHorizontal: 14, paddingVertical: 6, borderRadius: 20 },
  badgeText: { color: BLUE, fontSize: 11, fontWeight: '700', letterSpacing: 1 },
  title: { fontSize: 26, fontWeight: '800', color: '#0F2133', marginTop: 14 },
  subtitle: { color: '#6B7280', marginTop: 6, marginBottom: 22 },
  inputWrap: {
    flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#555',
    borderRadius: 10, paddingHorizontal: 14, height: 54, alignSelf: 'stretch',
  },
  floatLabel: {
    position: 'absolute', top: -9, left: 10, backgroundColor: '#fff',
    paddingHorizontal: 4, fontSize: 12, color: BLUE,
  },
  prefix: { fontSize: 16, color: '#111', marginRight: 12 },
  input: { flex: 1, fontSize: 16, color: '#111' },
  hint: { fontSize: 12, color: '#6B7280', marginTop: 18, marginBottom: 12 },
  button: {
    backgroundColor: BLUE, alignSelf: 'stretch', height: 54, borderRadius: 14,
    alignItems: 'center', justifyContent: 'center', marginTop: 14,
  },
  buttonDisabled: { opacity: 0.7 },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  otpBox: {
    backgroundColor: '#E3ECFE', alignSelf: 'stretch', borderRadius: 12,
    padding: 12, alignItems: 'center', marginTop: 18,
  },
  otpLabel: { color: '#374151', fontSize: 12 },
  otpValue: { color: BLUE, fontSize: 28, fontWeight: '800', letterSpacing: 6 },
  otpInput: {
    borderWidth: 1, borderColor: '#555', borderRadius: 10, height: 54, alignSelf: 'stretch',
    paddingHorizontal: 14, fontSize: 18, letterSpacing: 4, marginTop: 14, color: '#111',
  },
  error: { color: '#DC2626', marginTop: 12, fontSize: 13, textAlign: 'center' },
  terms: { fontSize: 12, color: '#4B5563', textAlign: 'center', marginTop: 20, lineHeight: 20 },
  link: { color: BLUE, fontWeight: '600', fontSize: 12, textAlign: 'center', marginTop: 8 },
  footer: { alignItems: 'center', paddingVertical: 26 },
  help: { color: '#4B5563', fontSize: 13, marginBottom: 4 },
});
// G:\wahano-driver\src\app\welcome.tsx
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';

export default function Welcome() {
  const router = useRouter();
  const { name } = useLocalSearchParams<{ name?: string }>();

  return (
    <View style={styles.container}>
      <Text style={styles.emoji}>🎉</Text>
      <Text style={styles.title}>Welcome{name ? `, ${name}` : ' to Wahano'}</Text>
      <Text style={styles.sub}>You are signed in. Every ride builds your reputation.</Text>
      <TouchableOpacity style={styles.button} onPress={() => router.replace('/')}>
        <Text style={styles.buttonText}>Log out</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center', padding: 24 },
  emoji: { fontSize: 56 },
  title: { fontSize: 28, fontWeight: '800', color: '#0F2133', marginTop: 12, textAlign: 'center' },
  sub: { color: '#6B7280', textAlign: 'center', marginTop: 8 },
  button: { backgroundColor: '#2563EB', paddingHorizontal: 32, height: 50, borderRadius: 14, justifyContent: 'center', marginTop: 28 },
  buttonText: { color: '#fff', fontWeight: '600', fontSize: 16 },
});
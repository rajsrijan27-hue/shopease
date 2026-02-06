import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import AppHeader from '../../components/AppHeader';
import { useRouter } from 'expo-router';

export default function Home() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <AppHeader title="ShopHub" />

      <View style={styles.content}>
        <Text style={styles.big}>🛍️ Welcome</Text>
        <Text style={styles.sub}>Discover products & deals</Text>

        <TouchableOpacity
          style={styles.card}
          onPress={() => router.push('/(tabs)/deals')}
        >
          <Text>🔥 Today’s Hot Deals</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.card}
          onPress={() => router.push('/(tabs)')}
        >
          <Text>🆕 New Arrivals</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  content: { padding: 16 },
  big: { fontSize: 26, fontWeight: 'bold', marginBottom: 6 },
  sub: { color: '#666', marginBottom: 16 },
  card: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 2,
  },
});

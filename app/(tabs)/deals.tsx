import { View, Text, FlatList, Image, StyleSheet } from 'react-native';
import { useEffect, useState } from 'react';
import AppHeader from '../../components/AppHeader';

export default function Deals() {
  const [deals, setDeals] = useState<any[]>([]);

  useEffect(() => {
    fetch('https://dummyjson.com/products?limit=10')
      .then(res => res.json())
      .then(data => setDeals(data.products));
  }, []);

  return (
    <View style={styles.container}>
      <AppHeader title="ShopHub" />

      <FlatList
        data={deals}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ padding: 16 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.thumbnail }} style={styles.image} />
            <View style={styles.info}>
              <Text style={styles.badge}>🔥 LIMITED DEAL</Text>
              <Text style={styles.name}>{item.title}</Text>
              <Text style={styles.price}>₹ {item.price}</Text>
              <Text style={styles.discount}>
                💸 {item.discountPercentage}% OFF
              </Text>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 2,
  },
  image: {
    width: 90,
    height: 90,
    borderRadius: 10,
    marginRight: 12,
  },
  info: { flex: 1, justifyContent: 'center' },
  badge: {
    color: '#e63946',
    fontWeight: 'bold',
    marginBottom: 4,
  },
  name: { fontSize: 16, fontWeight: '600', marginBottom: 4 },
  price: { fontSize: 15, fontWeight: 'bold' },
  discount: { color: '#2a9d8f', marginTop: 2 },
});

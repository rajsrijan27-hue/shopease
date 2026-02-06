import { View, Text, FlatList, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { useEffect, useState } from 'react';
import AppHeader from '../../components/AppHeader';

export default function Products() {
  const [products, setProducts] = useState<any[]>([]);

  useEffect(() => {
    fetch('https://dummyjson.com/products')
      .then(res => res.json())
      .then(data => setProducts(data.products));
  }, []);

  return (
    <View style={{ flex: 1, backgroundColor: '#f5f5f5' }}>
      <AppHeader title="Products" />

      <FlatList
        data={products}
        numColumns={2}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ padding: 10 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.thumbnail }} style={styles.image} />
            <Text numberOfLines={1} style={styles.name}>{item.title}</Text>
            <Text style={styles.price}>₹ {item.price}</Text>

            <TouchableOpacity style={styles.button}>
              <Text style={{ color: '#fff' }}>Track Price</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: '#fff',
    margin: 6,
    padding: 10,
    borderRadius: 12,
    elevation: 2,
  },
  image: {
    height: 120,
    borderRadius: 8,
    marginBottom: 6,
  },
  name: { fontWeight: '600' },
  price: { fontWeight: 'bold', marginVertical: 4 },
  button: {
    backgroundColor: '#000',
    padding: 8,
    borderRadius: 8,
    alignItems: 'center',
  },
});

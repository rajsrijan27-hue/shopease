import { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import AppHeader from '../../components/AppHeader';

export default function Emails() {
  const [emails, setEmails] = useState<any[]>([]);

  useEffect(() => {
    fetch('https://dummyjson.com/comments?limit=10')
      .then(res => res.json())
      .then(data => setEmails(data.comments));
  }, []);

  return (
    <View style={styles.container}>
      <AppHeader title="ShopHub" />

      <FlatList
        data={emails}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ padding: 16 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.badge}>📢 OFFER</Text>
            <Text style={styles.title}>{item.user.username}</Text>
            <Text style={styles.body}>{item.body}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  card: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 2,
  },
  badge: {
    color: '#d9534f',
    fontWeight: 'bold',
    marginBottom: 6,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 6,
  },
  body: {
    color: '#555',
    lineHeight: 20,
  },
});

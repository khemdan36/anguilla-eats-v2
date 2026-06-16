import { useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { supabase } from '../supabase';

export default function CategoryDetails() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [stores, setStores] = useState<any[]>([]);

  useEffect(() => {
    async function fetchStores() {
      const { data, error } = await supabase
        .from('stores')
        .select('*')
        .eq('category', id);//change 'Category' back to 'category'
        
      if (error) {
        console.error('Error fetching stores:', error);
      } else {
        setStores(data || []);
      }
    }
    fetchStores();
  }, [id]);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>{id} Stores</Text>
      <FlatList
        data={stores}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.title}>{item.name}</Text>
            <Text style={styles.address}>{item.address}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#121212' },
  header: { fontSize: 24, fontWeight: 'bold', color: 'white', marginBottom: 20 },
  card: { padding: 15, backgroundColor: '#1e1e1e', borderRadius: 10, marginBottom: 10 },
  title: { fontSize: 18, color: 'white', fontWeight: 'bold' },
  address: { color: '#ccc' }
});
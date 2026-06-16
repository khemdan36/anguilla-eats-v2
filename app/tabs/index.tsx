import React, { useEffect, useState } from 'react';
import { View, Text, Button, StyleSheet, ScrollView, TextInput, TouchableOpacity, Image } from 'react-native';
import { supabase } from '././supabase';

export default function HomeScreen() {
  const [stores, setStores] = useState<any[]>([]);

  const fetchStores = async () => {
    const { data } = await supabase.from('stores').select('*');
    setStores(data || []);
  };

  useEffect(() => {
    fetchStores();
  }, []);

  const deleteStore = async (id: number) => {
    await supabase.from('stores').delete().eq('id', id);
    setStores(stores.filter(s => s.id !== id));
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.welcomeText}>Welcome to IslandCart! 👋</Text>
      <Text style={styles.sectionTitle}>Added Stores</Text>
      {stores.map((item) => (
        <View key={item.id} style={styles.storeCard}>
          {item.image_url && <Image source={{ uri: item.image_url }} style={styles.storeImage} />}
          <Text style={{color: 'white', fontWeight: 'bold'}}>{item.name}</Text>
          <Text style={{color: '#ccc'}}>{item.address} • {item.category}</Text>
          <Button title="Delete" color="red" onPress={() => deleteStore(item.id)} />
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212', padding: 20 },
  welcomeText: { color: 'white', fontSize: 28, fontWeight: 'bold', marginTop: 40 },
  sectionTitle: { color: 'white', fontSize: 20, fontWeight: 'bold', marginTop: 20 },
  storeCard: { backgroundColor: '#2e2e2e', padding: 15, borderRadius: 10, marginBottom: 15 },
  storeImage: { width: '100%', height: 150, borderRadius: 10, marginBottom: 10 }
});
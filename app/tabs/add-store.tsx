import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet, Alert, Image, Text, ScrollView } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import * as FileSystem from 'expo-file-system/legacy';
import { decode } from 'base64-arraybuffer';
import { supabase } from '././supabase';

export default function AddStoreScreen() {
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [category, setCategory] = useState('');
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

  // --- CONFIGURATION ---
  // Ensure this matches the "Bucket ID" exactly as shown in your Supabase Storage Settings
  const BUCKET_ID = 'store-images'; // Use the exact name from your sidebar list 

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.7,
    });
    if (!result.canceled) setImageUri(result.assets[0].uri);
  };

  const handleAddStore = async () => {
    if (!imageUri || !name || !category) {
      Alert.alert('Error', 'Please fill in all fields and pick an image');
      return;
    }

    setUploading(true);
    console.log("Attempting to upload to bucket:", BUCKET_ID);

    try {
      const base64 = await FileSystem.readAsStringAsync(imageUri, { encoding: 'base64' });
      const filePath = '${Date.now()}.jpg';

      // Upload to Supabase Storage
      const { error: uploadError } = await supabase.storage
        .from(BUCKET_ID)
        .upload(filePath, decode(base64), { contentType: 'image/jpeg' });

      if (uploadError) throw uploadError;

      // Get Public URL
      const { data } = supabase.storage
        .from(BUCKET_ID)
        .getPublicUrl(filePath);

      // Save to database
      const { error: dbError } = await supabase
        .from('stores')
        .insert([{ name, address, category, image_url: data.publicUrl }]);

      if (dbError) throw dbError;

      Alert.alert('Success', 'Store added!');
      setName(''); setAddress(''); setCategory(''); setImageUri(null);
    } catch (error: any) {
      console.error("Upload Error Details:", error);
      Alert.alert('Error', 'Upload failed. Check terminal logs.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.headerTitle}>Add New Store</Text>
      <TextInput placeholder="Store Name" value={name} onChangeText={setName} style={styles.input} placeholderTextColor="#888" />
      <TextInput placeholder="Address" value={address} onChangeText={setAddress} style={styles.input} placeholderTextColor="#888" />
      <TextInput placeholder="Category" value={category} onChangeText={setCategory} style={styles.input} placeholderTextColor="#888" />
      
      <View style={styles.buttonContainer}>
        <Button title="Pick Image" onPress={pickImage} />
      </View>

      {imageUri && <Image source={{ uri: imageUri }} style={styles.imagePreview} />}
      
      <View style={styles.buttonContainer}>
        <Button title={uploading ? "Saving..." : "Save Store"} onPress={handleAddStore} disabled={uploading} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: '#121212', flexGrow: 1 },
  headerTitle: { color: 'white', fontSize: 24, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  input: { backgroundColor: '#1e1e1e', color: 'white', padding: 15, marginBottom: 15, borderRadius: 8 },
  buttonContainer: { marginVertical: 10 },
  imagePreview: { width: '100%', height: 200, borderRadius: 10, marginVertical: 15 }
});
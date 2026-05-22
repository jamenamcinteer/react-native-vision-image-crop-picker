import React, { useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import {
  VisionImageCamera,
  VisionImagePickerProvider,
  type VisionImageAsset,
} from '@react-native-labs/vision-image-picker';

export default function App() {
  const [asset, setAsset] = useState<VisionImageAsset | null>(null);

  return (
    <VisionImagePickerProvider>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.container}>
          <Text style={styles.title}>Vision Image Picker Example</Text>

          <VisionImageCamera
            onCapture={setAsset}
            onCancel={() => console.log('Camera cancelled')}
            onError={(error) => console.error(error)}
          />

          {asset ? (
            <View style={styles.result}>
              <Text style={styles.resultTitle}>Captured Asset</Text>
              <Text>{JSON.stringify(asset, null, 2)}</Text>
            </View>
          ) : null}
        </ScrollView>
      </SafeAreaView>
    </VisionImagePickerProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    padding: 24,
    gap: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
  },
  result: {
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#f2f2f2',
  },
  resultTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
});

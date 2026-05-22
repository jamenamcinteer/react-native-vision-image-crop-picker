import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import type { VisionImageCropperProps } from '../types';

export function VisionImageCropper(_props: VisionImageCropperProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>VisionImageCropper</Text>
      <Text style={styles.description}>
        Cropper component scaffolded. Cropping behavior is not implemented yet.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 16,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  description: {
    color: '#555',
  },
});

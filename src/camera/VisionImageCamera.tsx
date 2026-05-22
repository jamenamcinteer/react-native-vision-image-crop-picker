import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import type { VisionImageCameraProps } from '../types';

export function VisionImageCamera(_props: VisionImageCameraProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>VisionImageCamera</Text>
      <Text style={styles.description}>
        Camera component scaffolded. Capture behavior is not implemented yet.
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

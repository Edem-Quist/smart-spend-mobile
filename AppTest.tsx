import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>🎉 SmartSpend Test</Text>
      <Text style={styles.subtext}>If you see this, Expo Go is working!</Text>
      <Text style={styles.instructions}>Connection successful ✅</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
  },
  text: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#2196F3',
  },
  subtext: {
    fontSize: 18,
    color: '#666',
    marginBottom: 8,
  },
  instructions: {
    fontSize: 16,
    color: '#4CAF50',
    fontWeight: '600',
  },
});
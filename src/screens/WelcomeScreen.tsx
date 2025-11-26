import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

import { PrimaryButton } from '../components/PrimaryButton';
import { theme } from '../theme';
import type { RootStackParamList } from '../../App';

export default function WelcomeScreen() {
  const navigation = useNavigation<any>();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.heroSection}>
          <Text style={styles.title}>SmartSpend</Text>
          <Text style={styles.subtitle}>Track expenses, manage budgets, achieve financial goals</Text>
        </View>

        <View style={styles.iconSection}>
          <Text style={styles.iconTitle}>💰</Text>
        </View>

        <View style={styles.buttonSection}>
          <PrimaryButton
            title="Get Started"
            onPress={() => navigation.navigate('Signup' as never)}
            fullWidth
          />
          
          <PrimaryButton
            title="I already have an account"
            onPress={() => navigation.navigate('Login' as never)}
            variant="outline"
            fullWidth
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.primary,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: 'space-between',
  },
  heroSection: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 60,
  },
  title: {
    fontSize: 48,
    fontWeight: 'bold',
    color: theme.colors.surface,
    marginBottom: 16,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: 20,
  },
  iconSection: {
    alignItems: 'center',
    marginBottom: 40,
  },
  iconTitle: {
    fontSize: 80,
  },
  buttonSection: {
    paddingBottom: 40,
    gap: 16,
  },
});
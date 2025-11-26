import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card, Appbar, Switch } from 'react-native-paper';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';
import { theme } from '../theme';

export default function SettingsScreen() {
  const navigation = useNavigation();
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  const handleGoBack = () => {
    navigation.goBack();
  };

  const handleChangePassword = () => {
    Alert.alert('Change Password', 'This feature is coming soon!');
  };

  const handleHelpFAQ = () => {
    Alert.alert(
      'Help & FAQ', 
      'SmartSpend Expense Tracker\n\nFeatures:\n• Track expenses by category\n• Set monthly budgets\n• View analytics and reports\n• Generate sample data for testing\n\nFor support, contact: support@smartspend.app'
    );
  };

  const handleAbout = () => {
    Alert.alert(
      'About SmartSpend',
      'SmartSpend Expense Tracker v1.0.0\n\nA simple and intuitive expense tracking app to help you manage your finances.\n\nBuilt with React Native and Expo.\n\n© 2024 SmartSpend Team'
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <Appbar.Header style={styles.header}>
        <Appbar.BackAction onPress={handleGoBack} color={theme.colors.surface} />
        <Appbar.Content title="Settings" titleStyle={styles.headerTitle} />
      </Appbar.Header>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          {/* Preferences */}
          <Card style={styles.card}>
            <Card.Content>
              <Text style={styles.sectionTitle}>Preferences</Text>
              
              <View style={styles.settingsContainer}>
                <View style={styles.settingItem}>
                  <View style={styles.settingLeft}>
                    <MaterialIcons name="notifications" size={24} color={theme.colors.primary} />
                    <View style={styles.settingTextContainer}>
                      <Text style={styles.settingTitle}>Notifications</Text>
                      <Text style={styles.settingSubtitle}>Receive budget alerts</Text>
                    </View>
                  </View>
                  <Switch
                    value={notifications}
                    onValueChange={setNotifications}
                    color={theme.colors.primary}
                  />
                </View>

                <View style={styles.settingItem}>
                  <View style={styles.settingLeft}>
                    <MaterialIcons name="dark-mode" size={24} color={theme.colors.primary} />
                    <View style={styles.settingTextContainer}>
                      <Text style={styles.settingTitle}>Dark Mode</Text>
                      <Text style={styles.settingSubtitle}>Coming soon</Text>
                    </View>
                  </View>
                  <Switch
                    value={darkMode}
                    onValueChange={setDarkMode}
                    color={theme.colors.primary}
                    disabled
                  />
                </View>
              </View>
            </Card.Content>
          </Card>

          {/* Account */}
          <Card style={styles.card}>
            <Card.Content>
              <Text style={styles.sectionTitle}>Account</Text>
              
              <TouchableOpacity style={styles.menuItem} onPress={handleChangePassword}>
                <View style={styles.menuLeft}>
                  <MaterialIcons name="lock" size={24} color={theme.colors.primary} />
                  <Text style={styles.menuTitle}>Change Password</Text>
                </View>
                <MaterialIcons name="chevron-right" size={24} color={theme.colors.textSecondary} />
              </TouchableOpacity>
            </Card.Content>
          </Card>

          {/* Support */}
          <Card style={styles.card}>
            <Card.Content>
              <Text style={styles.sectionTitle}>Support</Text>
              
              <View style={styles.menuContainer}>
                <TouchableOpacity style={styles.menuItem} onPress={handleHelpFAQ}>
                  <View style={styles.menuLeft}>
                    <MaterialIcons name="help" size={24} color={theme.colors.primary} />
                    <Text style={styles.menuTitle}>Help & FAQ</Text>
                  </View>
                  <MaterialIcons name="chevron-right" size={24} color={theme.colors.textSecondary} />
                </TouchableOpacity>

                <TouchableOpacity style={styles.menuItem} onPress={handleAbout}>
                  <View style={styles.menuLeft}>
                    <MaterialIcons name="info" size={24} color={theme.colors.primary} />
                    <Text style={styles.menuTitle}>About</Text>
                  </View>
                  <MaterialIcons name="chevron-right" size={24} color={theme.colors.textSecondary} />
                </TouchableOpacity>
              </View>
            </Card.Content>
          </Card>

          {/* App Version */}
          <View style={styles.versionContainer}>
            <Text style={styles.versionText}>SmartSpend v1.0.0</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    backgroundColor: theme.colors.primary,
  },
  headerTitle: {
    color: theme.colors.surface,
    fontSize: 20,
    fontWeight: '600',
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 16,
  },
  card: {
    marginBottom: 16,
    backgroundColor: theme.colors.surface,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: 16,
  },
  settingsContainer: {
    gap: 16,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingTextContainer: {
    marginLeft: 12,
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    color: theme.colors.text,
    marginBottom: 2,
  },
  settingSubtitle: {
    fontSize: 14,
    color: theme.colors.textSecondary,
  },
  menuContainer: {
    gap: 8,
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  menuTitle: {
    fontSize: 16,
    color: theme.colors.text,
    marginLeft: 12,
  },
  versionContainer: {
    alignItems: 'center',
    marginTop: 24,
    marginBottom: 16,
  },
  versionText: {
    fontSize: 14,
    color: theme.colors.textSecondary,
  },
});
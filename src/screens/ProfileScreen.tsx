import React, { useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card, Appbar, Avatar, Button } from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';
import { useAuth } from '../contexts/AuthContext';
import { useExpenses } from '../contexts/ExpenseContext';
import { PrimaryButton } from '../components/PrimaryButton';
import { ExpenseCategory } from '../types';
import { theme } from '../theme';

export default function ProfileScreen() {
  const navigation = useNavigation();
  const { user, logout } = useAuth();
  const { expenses, addExpense } = useExpenses();

  const stats = useMemo(() => {
    if (!user) return null;
    
    const userExpenses = expenses.filter(exp => exp.userId === user.id);
    const totalExpenses = userExpenses.reduce((sum, exp) => sum + exp.amount, 0);
    const totalTransactions = userExpenses.length;
    const averageExpense = totalTransactions > 0 ? totalExpenses / totalTransactions : 0;
    
    const categories = new Set(userExpenses.map(exp => exp.category));
    const mostUsedCategory = userExpenses.length > 0
      ? Object.entries(
          userExpenses.reduce((acc, exp) => {
            acc[exp.category] = (acc[exp.category] || 0) + 1;
            return acc;
          }, {} as Record<string, number>)
        ).sort(([, a], [, b]) => b - a)[0]?.[0]
      : 'N/A';

    return {
      totalExpenses,
      totalTransactions,
      averageExpense,
      categoriesUsed: categories.size,
      mostUsedCategory: mostUsedCategory ? mostUsedCategory.charAt(0).toUpperCase() + mostUsedCategory.slice(1) : 'N/A'
    };
  }, [expenses, user]);

  const generateSampleData = async () => {
    if (!user) return;
    
    Alert.alert(
      'Load Sample Data',
      'This will add demo expenses to your account. Continue?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Load Data',
          onPress: async () => {
            try {
              const sampleExpenses = [
                {
                  amount: 25.50,
                  category: 'food' as ExpenseCategory,
                  date: new Date(Date.now() - 86400000).toISOString(),
                  description: 'Lunch at cafe',
                  note: 'Meeting with client',
                },
                {
                  amount: 15.00,
                  category: 'transportation' as ExpenseCategory,
                  date: new Date(Date.now() - 172800000).toISOString(),
                  description: 'Bus fare',
                },
                {
                  amount: 85.99,
                  category: 'shopping' as ExpenseCategory,
                  date: new Date(Date.now() - 259200000).toISOString(),
                  description: 'Grocery shopping',
                  note: 'Weekly groceries',
                },
                {
                  amount: 42.50,
                  category: 'entertainment' as ExpenseCategory,
                  date: new Date(Date.now() - 345600000).toISOString(),
                  description: 'Movie tickets',
                },
                {
                  amount: 120.00,
                  category: 'utilities' as ExpenseCategory,
                  date: new Date(Date.now() - 432000000).toISOString(),
                  description: 'Electric bill',
                },
                {
                  amount: 35.75,
                  category: 'healthcare' as ExpenseCategory,
                  date: new Date(Date.now() - 518400000).toISOString(),
                  description: 'Pharmacy',
                },
                {
                  amount: 18.99,
                  category: 'other' as ExpenseCategory,
                  date: new Date(Date.now() - 604800000).toISOString(),
                  description: 'Office supplies',
                }
              ];

              for (const expense of sampleExpenses) {
                await addExpense(expense);
              }
              
              Alert.alert('Success', 'Sample data loaded successfully!');
            } catch (error) {
              Alert.alert('Error', 'Failed to load sample data');
            }
          }
        }
      ]
    );
  };

  const clearAllData = async () => {
    Alert.alert(
      'Clear All Data',
      'This will permanently delete all your expenses and budgets. This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete All',
          style: 'destructive',
          onPress: async () => {
            try {
              await AsyncStorage.multiRemove(['@expenses', '@budgets', '@monthly-budgets']);
              Alert.alert('Success', 'All data cleared successfully!');
            } catch (error) {
              Alert.alert('Error', 'Failed to clear data');
            }
          }
        }
      ]
    );
  };

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: () => {
            logout();
            // Navigation handled by AuthContext
          }
        }
      ]
    );
  };

  if (!user || !stats) {
    return (
      <SafeAreaView style={styles.container}>
        <Appbar.Header style={styles.header}>
          <Appbar.Content title="Profile" titleStyle={styles.headerTitle} />
        </Appbar.Header>
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>Please login to view profile</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Appbar.Header style={styles.header}>
        <Appbar.Content title="Profile" titleStyle={styles.headerTitle} />
      </Appbar.Header>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          {/* User Info */}
          <Card style={styles.card}>
            <Card.Content style={styles.userCard}>
              <Avatar.Icon 
                size={80} 
                icon="account" 
                style={styles.avatar}
                color={theme.colors.primary}
              />
              <View style={styles.userInfo}>
                <Text style={styles.userName}>{user.name}</Text>
                <View style={styles.emailContainer}>
                  <MaterialIcons name="email" size={16} color={theme.colors.textSecondary} />
                  <Text style={styles.userEmail}>{user.email}</Text>
                </View>
              </View>
            </Card.Content>
          </Card>

          {/* Statistics */}
          <Card style={styles.card}>
            <Card.Content>
              <Text style={styles.sectionTitle}>Your Statistics</Text>
              
              <View style={styles.statsContainer}>
                <View style={styles.statRow}>
                  <View style={styles.statIconContainer}>
                    <MaterialIcons name="attach-money" size={20} color={theme.colors.primary} />
                  </View>
                  <View style={styles.statContent}>
                    <Text style={styles.statLabel}>Total Spent</Text>
                    <Text style={styles.statValue}>${stats.totalExpenses.toFixed(2)}</Text>
                  </View>
                </View>

                <View style={styles.statRow}>
                  <View style={styles.statIconContainer}>
                    <MaterialIcons name="trending-up" size={20} color={theme.colors.primary} />
                  </View>
                  <View style={styles.statContent}>
                    <Text style={styles.statLabel}>Total Transactions</Text>
                    <Text style={styles.statValue}>{stats.totalTransactions}</Text>
                  </View>
                </View>

                <View style={styles.statRow}>
                  <View style={styles.statIconContainer}>
                    <MaterialIcons name="calculate" size={20} color={theme.colors.primary} />
                  </View>
                  <View style={styles.statContent}>
                    <Text style={styles.statLabel}>Average Expense</Text>
                    <Text style={styles.statValue}>${stats.averageExpense.toFixed(2)}</Text>
                  </View>
                </View>

                <View style={styles.statRow}>
                  <View style={styles.statIconContainer}>
                    <MaterialIcons name="category" size={20} color={theme.colors.primary} />
                  </View>
                  <View style={styles.statContent}>
                    <Text style={styles.statLabel}>Most Used Category</Text>
                    <Text style={styles.statValue}>{stats.mostUsedCategory}</Text>
                  </View>
                </View>
              </View>
            </Card.Content>
          </Card>

          {/* Developer Tools */}
          <Card style={styles.card}>
            <Card.Content>
              <Text style={styles.sectionTitle}>Developer Tools</Text>
              
              <View style={styles.toolsContainer}>
                <TouchableOpacity style={styles.toolButton} onPress={generateSampleData}>
                  <MaterialIcons name="storage" size={24} color={theme.colors.primary} />
                  <View style={styles.toolTextContainer}>
                    <Text style={styles.toolTitle}>Load Sample Data</Text>
                    <Text style={styles.toolSubtitle}>Add demo expenses for testing</Text>
                  </View>
                </TouchableOpacity>

                <TouchableOpacity style={styles.dangerToolButton} onPress={clearAllData}>
                  <MaterialIcons name="delete" size={24} color={theme.colors.error} />
                  <View style={styles.toolTextContainer}>
                    <Text style={[styles.toolTitle, { color: theme.colors.error }]}>Clear All Data</Text>
                    <Text style={[styles.toolSubtitle, { color: theme.colors.error }]}>Delete all expenses & budgets</Text>
                  </View>
                </TouchableOpacity>
              </View>
            </Card.Content>
          </Card>

          {/* Actions */}
          <View style={styles.actionsContainer}>
            <TouchableOpacity style={styles.settingsButton} onPress={() => navigation.navigate('Settings' as never)}>
              <MaterialIcons name="settings" size={24} color={theme.colors.primary} />
              <Text style={styles.settingsText}>Settings</Text>
              <MaterialIcons name="chevron-right" size={24} color={theme.colors.textSecondary} />
            </TouchableOpacity>

            <PrimaryButton
              title="Logout"
              onPress={handleLogout}
              variant="danger"
              style={styles.logoutButton}
              leftIcon="logout"
            />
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
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  emptyText: {
    fontSize: 16,
    color: theme.colors.textSecondary,
  },
  card: {
    marginBottom: 16,
    backgroundColor: theme.colors.surface,
  },
  userCard: {
    alignItems: 'center',
    paddingVertical: 16,
  },
  avatar: {
    backgroundColor: theme.colors.surfaceVariant,
    marginBottom: 16,
  },
  userInfo: {
    alignItems: 'center',
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: 8,
  },
  emailContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  userEmail: {
    fontSize: 16,
    color: theme.colors.textSecondary,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: 16,
  },
  statsContainer: {
    gap: 16,
  },
  statRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statIconContainer: {
    width: 40,
    height: 40,
    backgroundColor: theme.colors.surfaceVariant,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  statContent: {
    flex: 1,
  },
  statLabel: {
    fontSize: 14,
    color: theme.colors.textSecondary,
  },
  statValue: {
    fontSize: 16,
    fontWeight: '500',
    color: theme.colors.text,
  },
  toolsContainer: {
    gap: 12,
  },
  toolButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: theme.colors.surfaceVariant,
    borderRadius: 12,
  },
  dangerToolButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#ffebee',
    borderRadius: 12,
  },
  toolTextContainer: {
    marginLeft: 12,
    flex: 1,
  },
  toolTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: theme.colors.text,
  },
  toolSubtitle: {
    fontSize: 14,
    color: theme.colors.textSecondary,
  },
  actionsContainer: {
    gap: 12,
  },
  settingsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    backgroundColor: theme.colors.surface,
    borderRadius: 12,
  },
  settingsText: {
    fontSize: 16,
    color: theme.colors.text,
    flex: 1,
    marginLeft: 12,
  },
  logoutButton: {
    marginTop: 8,
  },
});
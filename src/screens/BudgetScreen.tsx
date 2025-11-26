import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button, Card, ProgressBar, Appbar } from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useExpenses } from '../contexts/ExpenseContext';
import { useAuth } from '../contexts/AuthContext';
import { PrimaryButton } from '../components/PrimaryButton';
import { theme } from '../theme';

interface MonthlyBudget {
  month: number;
  year: number;
  limit: number;
}

export default function BudgetScreen() {
  const { expenses } = useExpenses();
  const { user } = useAuth();
  
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();
  
  const [budgets, setBudgets] = useState<MonthlyBudget[]>([]);
  const [budgetAmount, setBudgetAmount] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);

  const currentBudget = budgets.find(b => b.month === currentMonth && b.year === currentYear);

  React.useEffect(() => {
    loadBudgets();
    if (!currentBudget) {
      setIsEditing(true);
    } else {
      setBudgetAmount(currentBudget.limit.toString());
    }
  }, [currentBudget?.limit]);

  const loadBudgets = async () => {
    if (!user) return;
    try {
      const budgetsData = await AsyncStorage.getItem('@monthly-budgets');
      if (budgetsData) {
        const allBudgets: MonthlyBudget[] = JSON.parse(budgetsData);
        setBudgets(allBudgets);
      }
    } catch (error) {
      console.error('Failed to load budgets:', error);
    }
  };

  const saveBudgets = async (newBudgets: MonthlyBudget[]) => {
    try {
      await AsyncStorage.setItem('@monthly-budgets', JSON.stringify(newBudgets));
      setBudgets(newBudgets);
    } catch (error) {
      console.error('Failed to save budgets:', error);
      throw new Error('Failed to save budget');
    }
  };

  const getMonthlyExpenses = (month: number, year: number) => {
    if (!user) return 0;
    return expenses
      .filter(expense => {
        const expenseDate = new Date(expense.date);
        return expense.userId === user.id && 
               expenseDate.getMonth() === month && 
               expenseDate.getFullYear() === year;
      })
      .reduce((sum, expense) => sum + expense.amount, 0);
  };

  const monthlyExpenses = useMemo(() => {
    return getMonthlyExpenses(currentMonth, currentYear);
  }, [expenses, currentMonth, currentYear, user]);

  const monthName = new Date(currentYear, currentMonth).toLocaleDateString('en-US', { month: 'long' });

  const handleSaveBudget = async () => {
    const amount = parseFloat(budgetAmount);
    if (isNaN(amount) || amount <= 0) {
      Alert.alert('Error', 'Please enter a valid budget amount');
      return;
    }

    setLoading(true);
    try {
      const updatedBudgets = budgets.filter(b => 
        !(b.month === currentMonth && b.year === currentYear)
      );
      updatedBudgets.push({
        month: currentMonth,
        year: currentYear,
        limit: amount
      });
      
      await saveBudgets(updatedBudgets);
      Alert.alert('Success', 'Budget saved successfully!');
      setIsEditing(false);
    } catch (error) {
      Alert.alert('Error', 'Failed to save budget');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    if (currentBudget) {
      setBudgetAmount(currentBudget.limit.toString());
      setIsEditing(false);
    } else {
      setBudgetAmount('');
    }
  };

  // Get budgets for the last 6 months
  const recentBudgets = useMemo(() => {
    const budgetsHistory = [];
    for (let i = 0; i < 6; i++) {
      const date = new Date(currentYear, currentMonth - i);
      const month = date.getMonth();
      const year = date.getFullYear();
      const budget = budgets.find(b => b.month === month && b.year === year);
      const spent = getMonthlyExpenses(month, year);
      
      budgetsHistory.push({
        month: date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
        budget: budget?.limit || 0,
        spent,
        percentage: budget ? Math.min((spent / budget.limit) * 100, 100) : 0,
        isOverBudget: budget ? spent > budget.limit : false
      });
    }
    return budgetsHistory;
  }, [budgets, expenses, currentMonth, currentYear, user]);

  const getProgressColor = (percentage: number, isOverBudget: boolean) => {
    if (isOverBudget) return theme.colors.error;
    if (percentage >= 80) return '#FF9800'; // Orange warning
    return theme.colors.primary;
  };

  return (
    <SafeAreaView style={styles.container}>
      <Appbar.Header style={styles.header}>
        <Appbar.Content title="Budget" titleStyle={styles.headerTitle} />
      </Appbar.Header>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          {/* Current Month Budget */}
          {!isEditing && currentBudget ? (
            <Card style={styles.card}>
              <Card.Content>
                <Text style={styles.cardTitle}>{monthName} Budget</Text>
                
                <View style={styles.budgetRow}>
                  <Text style={styles.budgetAmount}>${currentBudget.limit.toFixed(2)}</Text>
                  <Text style={styles.budgetSpent}>
                    Spent: ${monthlyExpenses.toFixed(2)}
                  </Text>
                </View>
                
                <View style={styles.progressContainer}>
                  <ProgressBar
                    progress={currentBudget.limit > 0 ? Math.min(monthlyExpenses / currentBudget.limit, 1) : 0}
                    color={getProgressColor(
                      (monthlyExpenses / currentBudget.limit) * 100, 
                      monthlyExpenses > currentBudget.limit
                    )}
                    style={styles.progressBar}
                  />
                  <Text style={styles.progressText}>
                    {((monthlyExpenses / currentBudget.limit) * 100).toFixed(1)}%
                  </Text>
                </View>
                
                <View style={styles.remainingContainer}>
                  <Text style={[
                    styles.remainingText,
                    { color: monthlyExpenses > currentBudget.limit ? theme.colors.error : theme.colors.primary }
                  ]}>
                    {monthlyExpenses > currentBudget.limit 
                      ? `Over budget by $${(monthlyExpenses - currentBudget.limit).toFixed(2)}`
                      : `Remaining: $${(currentBudget.limit - monthlyExpenses).toFixed(2)}`
                    }
                  </Text>
                </View>
              </Card.Content>
              
              <Card.Actions>
                <PrimaryButton
                  title="Update Budget"
                  onPress={() => setIsEditing(true)}
                  style={styles.updateButton}
                />
              </Card.Actions>
            </Card>
          ) : (
            <Card style={styles.card}>
              <Card.Content>
                <Text style={styles.cardTitle}>Set {monthName} Budget</Text>
                
                <View style={styles.inputGroup}>
                  <Text style={styles.label}>Budget Amount</Text>
                  <TextInput
                    style={styles.input}
                    value={budgetAmount}
                    onChangeText={setBudgetAmount}
                    placeholder="Enter budget amount"
                    keyboardType="numeric"
                    placeholderTextColor={theme.colors.textSecondary}
                  />
                </View>
                
                <View style={styles.buttonRow}>
                  {currentBudget && (
                    <PrimaryButton
                      title="Cancel"
                      onPress={handleCancel}
                      variant="outline"
                      style={styles.halfButton}
                    />
                  )}
                  <PrimaryButton
                    title="Save Budget"
                    onPress={handleSaveBudget}
                    loading={loading}
                    disabled={loading}
                    style={currentBudget ? styles.halfButton : styles.fullButton}
                  />
                </View>
              </Card.Content>
            </Card>
          )}

          {/* Budget History */}
          <Card style={styles.card}>
            <Card.Content>
              <Text style={styles.cardTitle}>Budget History</Text>
              
              {recentBudgets.map((item, index) => (
                <View key={index} style={styles.historyItem}>
                  <View style={styles.historyHeader}>
                    <Text style={styles.historyMonth}>{item.month}</Text>
                    <Text style={styles.historyBudget}>
                      {item.budget > 0 ? `$${item.budget.toFixed(2)}` : 'No budget set'}
                    </Text>
                  </View>
                  
                  {item.budget > 0 && (
                    <>
                      <View style={styles.historyDetails}>
                        <Text style={styles.historyText}>
                          Spent: ${item.spent.toFixed(2)}
                        </Text>
                        <Text style={styles.historyText}>
                          {item.isOverBudget 
                            ? `Over by: $${(item.spent - item.budget).toFixed(2)}`
                            : `Remaining: $${(item.budget - item.spent).toFixed(2)}`
                          }
                        </Text>
                      </View>
                      <ProgressBar
                        progress={item.percentage / 100}
                        color={getProgressColor(item.percentage, item.isOverBudget)}
                        style={styles.historyProgressBar}
                      />
                    </>
                  )}
                </View>
              ))}
            </Card.Content>
          </Card>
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
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: 16,
  },
  budgetRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  budgetAmount: {
    fontSize: 24,
    fontWeight: 'bold',
    color: theme.colors.primary,
  },
  budgetSpent: {
    fontSize: 16,
    color: theme.colors.textSecondary,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  progressBar: {
    flex: 1,
    height: 8,
    marginRight: 8,
  },
  progressText: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    minWidth: 40,
    textAlign: 'right',
  },
  remainingContainer: {
    alignItems: 'center',
  },
  remainingText: {
    fontSize: 16,
    fontWeight: '500',
  },
  inputGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 16,
    fontWeight: '500',
    color: theme.colors.text,
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: theme.colors.text,
    backgroundColor: theme.colors.surface,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
  },
  halfButton: {
    flex: 1,
  },
  fullButton: {
    width: '100%',
  },
  updateButton: {
    marginLeft: 'auto',
  },
  historyItem: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  historyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  historyMonth: {
    fontSize: 16,
    fontWeight: '500',
    color: theme.colors.text,
  },
  historyBudget: {
    fontSize: 16,
    color: theme.colors.textSecondary,
  },
  historyDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  historyText: {
    fontSize: 14,
    color: theme.colors.textSecondary,
  },
  historyProgressBar: {
    height: 6,
  },
});
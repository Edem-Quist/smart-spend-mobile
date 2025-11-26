import React, { useMemo, useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card, Appbar } from 'react-native-paper';
import { Picker } from '@react-native-picker/picker';
import { useExpenses } from '../contexts/ExpenseContext';
import { useAuth } from '../contexts/AuthContext';
import { EmptyState } from '../components/EmptyState';
import { CATEGORY_COLORS } from '../types';
import { theme } from '../theme';

export default function AnalyticsScreen() {
  const { expenses } = useExpenses();
  const { user } = useAuth();
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());

  const userExpenses = useMemo(() => {
    return user ? expenses.filter(expense => expense.userId === user.id) : [];
  }, [expenses, user]);

  const categoryData = useMemo(() => {
    const categoryTotals: Record<string, number> = {};
    
    userExpenses
      .filter(expense => new Date(expense.date).getFullYear() === selectedYear)
      .forEach(expense => {
        categoryTotals[expense.category] = (categoryTotals[expense.category] || 0) + expense.amount;
      });

    return Object.entries(categoryTotals)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);
  }, [userExpenses, selectedYear]);

  const monthlyData = useMemo(() => {
    const monthlyTotals: Record<number, number> = {};
    
    userExpenses
      .filter(expense => new Date(expense.date).getFullYear() === selectedYear)
      .forEach(expense => {
        const month = new Date(expense.date).getMonth();
        monthlyTotals[month] = (monthlyTotals[month] || 0) + expense.amount;
      });

    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    
    return months.map((name, index) => ({
      name,
      amount: monthlyTotals[index] || 0
    }));
  }, [userExpenses, selectedYear]);

  const totalSpent = categoryData.reduce((sum, item) => sum + item.value, 0);
  const maxCategoryAmount = Math.max(...categoryData.map(item => item.value), 1);
  const maxMonthlyAmount = Math.max(...monthlyData.map(item => item.amount), 1);

  const availableYears = useMemo(() => {
    const years = new Set<number>();
    userExpenses.forEach(expense => {
      years.add(new Date(expense.date).getFullYear());
    });
    return Array.from(years).sort((a, b) => b - a);
  }, [userExpenses]);

  const yearExpenses = userExpenses.filter(e => new Date(e.date).getFullYear() === selectedYear);

  if (userExpenses.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <Appbar.Header style={styles.header}>
          <Appbar.Content title="Analytics" titleStyle={styles.headerTitle} />
        </Appbar.Header>

        <View style={styles.emptyContainer}>
          <EmptyState
            icon="analytics"
            title="No Data Available"
            description="Add some expenses to see your spending analytics and insights."
          />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Appbar.Header style={styles.header}>
        <Appbar.Content title="Analytics" titleStyle={styles.headerTitle} />
      </Appbar.Header>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          {/* Year Selector */}
          {availableYears.length > 1 && (
            <Card style={styles.card}>
              <Card.Content>
                <Text style={styles.sectionTitle}>Select Year</Text>
                <View style={styles.pickerContainer}>
                  <Picker
                    selectedValue={selectedYear}
                    onValueChange={(itemValue) => setSelectedYear(itemValue)}
                    style={styles.picker}
                  >
                    {availableYears.map(year => (
                      <Picker.Item key={year} label={year.toString()} value={year} />
                    ))}
                  </Picker>
                </View>
              </Card.Content>
            </Card>
          )}

          {/* Total Overview */}
          <Card style={styles.card}>
            <Card.Content>
              <Text style={styles.sectionTitle}>Total Spent in {selectedYear}</Text>
              <Text style={styles.totalAmount}>${totalSpent.toFixed(2)}</Text>
            </Card.Content>
          </Card>

          {/* Category Breakdown */}
          {categoryData.length > 0 && (
            <Card style={styles.card}>
              <Card.Content>
                <Text style={styles.sectionTitle}>Spending by Category</Text>
                
                <View style={styles.categoryList}>
                  {categoryData.map((item, index) => {
                    const percentage = (item.value / maxCategoryAmount) * 100;
                    const categoryColor = CATEGORY_COLORS[item.name as keyof typeof CATEGORY_COLORS] || theme.colors.primary;
                    
                    return (
                      <View key={item.name} style={styles.categoryItem}>
                        <View style={styles.categoryHeader}>
                          <View style={styles.categoryLabelContainer}>
                            <View style={[styles.categoryColorIndicator, { backgroundColor: categoryColor }]} />
                            <Text style={styles.categoryLabel}>
                              {index + 1}. {item.name.charAt(0).toUpperCase() + item.name.slice(1)}
                            </Text>
                          </View>
                          <Text style={styles.categoryAmount}>${item.value.toFixed(2)}</Text>
                        </View>
                        <View style={styles.categoryBarContainer}>
                          <View 
                            style={[
                              styles.categoryBar,
                              { 
                                width: `${percentage}%`,
                                backgroundColor: categoryColor 
                              }
                            ]} 
                          />
                        </View>
                      </View>
                    );
                  })}
                </View>
              </Card.Content>
            </Card>
          )}

          {/* Monthly Trends */}
          <Card style={styles.card}>
            <Card.Content>
              <Text style={styles.sectionTitle}>Monthly Trends</Text>
              
              <View style={styles.monthlyChart}>
                {monthlyData.map((item) => {
                  const height = maxMonthlyAmount > 0 ? (item.amount / maxMonthlyAmount) * 100 : 0;
                  
                  return (
                    <View key={item.name} style={styles.monthColumn}>
                      <View style={styles.monthBarContainer}>
                        <View 
                          style={[
                            styles.monthBar,
                            { 
                              height: `${height}%`,
                              backgroundColor: item.amount > 0 ? theme.colors.primary : theme.colors.border
                            }
                          ]} 
                        />
                      </View>
                      <Text style={styles.monthLabel}>{item.name}</Text>
                      {item.amount > 0 && (
                        <Text style={styles.monthAmount}>${item.amount.toFixed(0)}</Text>
                      )}
                    </View>
                  );
                })}
              </View>
            </Card.Content>
          </Card>

          {/* Statistics */}
          <Card style={styles.card}>
            <Card.Content>
              <Text style={styles.sectionTitle}>Statistics</Text>
              <View style={styles.statisticsContainer}>
                <View style={styles.statItem}>
                  <Text style={styles.statLabel}>Total Transactions</Text>
                  <Text style={styles.statValue}>{yearExpenses.length}</Text>
                </View>
                <View style={styles.statItem}>
                  <Text style={styles.statLabel}>Average Transaction</Text>
                  <Text style={styles.statValue}>
                    ${yearExpenses.length > 0 ? (totalSpent / yearExpenses.length).toFixed(2) : '0.00'}
                  </Text>
                </View>
                <View style={styles.statItem}>
                  <Text style={styles.statLabel}>Highest Category</Text>
                  <Text style={styles.statValue}>
                    {categoryData[0]?.name.charAt(0).toUpperCase() + (categoryData[0]?.name.slice(1) || '') || 'N/A'}
                  </Text>
                </View>
                <View style={styles.statItem}>
                  <Text style={styles.statLabel}>Most Active Month</Text>
                  <Text style={styles.statValue}>
                    {monthlyData.reduce((max, current) => current.amount > max.amount ? current : max, monthlyData[0])?.name || 'N/A'}
                  </Text>
                </View>
              </View>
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
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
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
  totalAmount: {
    fontSize: 32,
    fontWeight: 'bold',
    color: theme.colors.primary,
    textAlign: 'center',
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: 8,
    backgroundColor: theme.colors.surface,
    overflow: 'hidden',
  },
  picker: {
    color: theme.colors.text,
  },
  categoryList: {
    gap: 12,
  },
  categoryItem: {
    marginBottom: 8,
  },
  categoryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  categoryLabelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  categoryColorIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 8,
  },
  categoryLabel: {
    fontSize: 14,
    color: theme.colors.text,
  },
  categoryAmount: {
    fontSize: 14,
    fontWeight: '500',
    color: theme.colors.text,
  },
  categoryBarContainer: {
    height: 6,
    backgroundColor: theme.colors.border,
    borderRadius: 3,
    overflow: 'hidden',
  },
  categoryBar: {
    height: '100%',
    borderRadius: 3,
  },
  monthlyChart: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 120,
    paddingHorizontal: 4,
  },
  monthColumn: {
    flex: 1,
    alignItems: 'center',
    marginHorizontal: 1,
  },
  monthBarContainer: {
    height: 80,
    justifyContent: 'flex-end',
    width: '80%',
  },
  monthBar: {
    width: '100%',
    minHeight: 2,
    borderRadius: 2,
  },
  monthLabel: {
    fontSize: 10,
    color: theme.colors.textSecondary,
    marginTop: 4,
  },
  monthAmount: {
    fontSize: 8,
    color: theme.colors.textSecondary,
  },
  statisticsContainer: {
    gap: 12,
  },
  statItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  statLabel: {
    fontSize: 14,
    color: theme.colors.textSecondary,
  },
  statValue: {
    fontSize: 14,
    fontWeight: '500',
    color: theme.colors.text,
  },
});
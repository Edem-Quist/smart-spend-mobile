import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, FlatList, TextInput, Alert, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FAB, Searchbar } from 'react-native-paper';
import { MaterialIcons } from '@expo/vector-icons';
import { Picker } from '@react-native-picker/picker';
import { useNavigation } from '@react-navigation/native';

import { theme } from '../theme';
import { useExpenses } from '../contexts/ExpenseContext';
import { ExpenseItem } from '../components/ExpenseItem';
import { EmptyState } from '../components/EmptyState';
import { Expense } from '../types';

export default function ExpenseListScreen() {
  const navigation = useNavigation<any>();
  const { expenses, deleteExpense } = useExpenses();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMonth, setSelectedMonth] = useState<string>('all');
  const [showFilters, setShowFilters] = useState(false);

  const filteredExpenses = useMemo(() => {
    let filtered = [...expenses];

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(expense =>
        expense.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (expense.description && expense.description.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (expense.note && expense.note.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }

    // Filter by month
    if (selectedMonth !== 'all') {
      const [year, month] = selectedMonth.split('-').map(Number);
      filtered = filtered.filter(expense => {
        const expenseDate = new Date(expense.date);
        return expenseDate.getFullYear() === year && expenseDate.getMonth() === month - 1;
      });
    }

    // Sort by date (newest first)
    filtered.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    return filtered;
  }, [expenses, searchQuery, selectedMonth]);

  const handleEdit = (expense: Expense) => {
    navigation.navigate('EditExpense', { expenseId: expense.id });
  };

  const handleDelete = (id: string) => {
    Alert.alert(
      'Delete Expense',
      'Are you sure you want to delete this expense?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete', 
          style: 'destructive',
          onPress: () => deleteExpense(id)
        }
      ]
    );
  };

  // Get unique months from expenses
  const availableMonths = useMemo(() => {
    const months = new Set<string>();
    expenses.forEach(expense => {
      const date = new Date(expense.date);
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      months.add(monthKey);
    });
    return Array.from(months).sort().reverse();
  }, [expenses]);

  const formatMonthLabel = (monthKey: string) => {
    const [year, monthNum] = monthKey.split('-');
    const date = new Date(parseInt(year), parseInt(monthNum) - 1);
    return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  };

  const renderExpenseItem = ({ item }: { item: Expense }) => (
    <ExpenseItem
      expense={item}
      onPress={() => {}}
      onEdit={handleEdit}
      onDelete={handleDelete}
    />
  );

  const renderEmptyState = () => {
    if (expenses.length === 0) {
      return (
        <EmptyState
          icon="add"
          title="No Expenses Yet"
          description="Start tracking your spending by adding your first expense."
        />
      );
    } else {
      return (
        <EmptyState
          icon="search"
          title="No Results Found"
          description="Try adjusting your search or filter criteria."
        />
      );
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Expenses</Text>
        
        {expenses.length > 0 && (
          <TouchableOpacity 
            style={styles.filterButton}
            onPress={() => setShowFilters(!showFilters)}
          >
            <MaterialIcons 
              name="filter-list" 
              size={24} 
              color={theme.colors.surface} 
            />
          </TouchableOpacity>
        )}
      </View>

      {/* Search and Filters */}
      {expenses.length > 0 && (
        <View style={styles.searchSection}>
          <Searchbar
            placeholder="Search expenses..."
            onChangeText={setSearchQuery}
            value={searchQuery}
            style={styles.searchBar}
            inputStyle={styles.searchInput}
            iconColor={theme.colors.primary}
          />
          
          {showFilters && availableMonths.length > 0 && (
            <View style={styles.filterSection}>
              <Text style={styles.filterLabel}>Filter by month:</Text>
              <View style={styles.pickerContainer}>
                <Picker
                  selectedValue={selectedMonth}
                  onValueChange={setSelectedMonth}
                  style={styles.picker}
                >
                  <Picker.Item label="All Months" value="all" />
                  {availableMonths.map(month => (
                    <Picker.Item 
                      key={month} 
                      label={formatMonthLabel(month)} 
                      value={month} 
                    />
                  ))}
                </Picker>
              </View>
            </View>
          )}
        </View>
      )}

      {/* Results Count */}
      {filteredExpenses.length > 0 && (
        <View style={styles.resultsSection}>
          <Text style={styles.resultsText}>
            {filteredExpenses.length} expense{filteredExpenses.length !== 1 ? 's' : ''} found
          </Text>
        </View>
      )}

      {/* Expense List */}
      <View style={styles.listContainer}>
        {filteredExpenses.length === 0 ? (
          renderEmptyState()
        ) : (
          <FlatList
            data={filteredExpenses}
            renderItem={renderExpenseItem}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.listContent}
          />
        )}
      </View>

      {/* Floating Add Button */}
      <FAB
        icon="plus"
        style={styles.fab}
        onPress={() => navigation.navigate('AddExpense')}
      />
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
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: theme.colors.surface,
  },
  filterButton: {
    padding: 8,
  },
  searchSection: {
    backgroundColor: theme.colors.primary,
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  searchBar: {
    elevation: 4,
    backgroundColor: theme.colors.surface,
  },
  searchInput: {
    color: theme.colors.text,
  },
  filterSection: {
    marginTop: 12,
  },
  filterLabel: {
    color: theme.colors.surface,
    fontSize: 14,
    marginBottom: 8,
  },
  pickerContainer: {
    backgroundColor: theme.colors.surface,
    borderRadius: 8,
    overflow: 'hidden',
  },
  picker: {
    color: theme.colors.text,
    backgroundColor: theme.colors.surface,
  },
  resultsSection: {
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  resultsText: {
    fontSize: 14,
    color: theme.colors.textSecondary,
  },
  listContainer: {
    flex: 1,
    paddingHorizontal: 20,
  },
  listContent: {
    paddingBottom: 100, // Space for FAB
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 80, // Above bottom navigation
    backgroundColor: theme.colors.primary,
  },
});
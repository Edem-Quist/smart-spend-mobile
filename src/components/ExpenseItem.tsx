import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { Expense, ExpenseCategory } from '../types';
import { theme } from '../theme';

interface ExpenseItemProps {
  expense: Expense;
  onPress?: (expense: Expense) => void;
  onEdit?: (expense: Expense) => void;
  onDelete?: (expenseId: string) => void;
}

const categoryIcons: Record<ExpenseCategory, keyof typeof MaterialIcons.glyphMap> = {
  food: 'restaurant',
  transportation: 'directions-car',
  entertainment: 'movie',
  shopping: 'shopping-bag',
  healthcare: 'local-hospital',
  utilities: 'flash-on',
  other: 'category',
};

export function ExpenseItem({ expense, onPress, onEdit, onDelete }: ExpenseItemProps) {
  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    });
  };

  const formatCurrency = (amount: number) => {
    return `$${amount.toFixed(2)}`;
  };

  const handlePress = () => {
    if (onPress) {
      onPress(expense);
    }
  };

  const handleEdit = () => {
    if (onEdit) {
      onEdit(expense);
    }
  };

  const handleDelete = () => {
    if (onDelete) {
      onDelete(expense.id);
    }
  };

  return (
    <TouchableOpacity style={styles.container} onPress={handlePress} activeOpacity={0.7}>
      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <MaterialIcons
            name={categoryIcons[expense.category]}
            size={24}
            color={theme.colors.primary}
          />
        </View>
        
        <View style={styles.details}>
          <Text style={styles.description} numberOfLines={1}>
            {expense.description}
          </Text>
          <View style={styles.metadata}>
            <Text style={styles.category}>{expense.category}</Text>
            <Text style={styles.date}>{formatDate(expense.date)}</Text>
          </View>
        </View>
        
        <View style={styles.amountContainer}>
          <Text style={styles.amount}>{formatCurrency(expense.amount)}</Text>
          <View style={styles.actions}>
            {onEdit && (
              <TouchableOpacity onPress={handleEdit} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
                <MaterialIcons name="edit" size={16} color={theme.colors.textSecondary} />
              </TouchableOpacity>
            )}
            {onDelete && (
              <TouchableOpacity onPress={handleDelete} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
                <MaterialIcons name="delete" size={16} color={theme.colors.error} />
              </TouchableOpacity>
            )}
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.surface,
    borderRadius: 12,
    marginVertical: 4,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  details: {
    flex: 1,
  },
  description: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: 4,
  },
  metadata: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  category: {
    fontSize: 12,
    color: theme.colors.textSecondary,
    textTransform: 'capitalize',
    marginRight: 8,
  },
  date: {
    fontSize: 12,
    color: theme.colors.textSecondary,
  },
  amountContainer: {
    alignItems: 'flex-end',
  },
  amount: {
    fontSize: 16,
    fontWeight: '700',
    color: theme.colors.text,
    marginBottom: 4,
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
  },
});
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { Budget } from '../types';
import { theme } from '../theme';

interface BudgetCardProps {
  budget: Budget;
  onPress?: (budget: Budget) => void;
  onEdit?: (budget: Budget) => void;
  onDelete?: (budgetId: string) => void;
}

export function BudgetCard({ budget, onPress, onEdit, onDelete }: BudgetCardProps) {
  const spentPercentage = Math.min((budget.spent / budget.amount) * 100, 100);
  const isOverBudget = budget.spent > budget.amount;
  
  const formatCurrency = (amount: number) => {
    return `$${amount.toFixed(2)}`;
  };

  const handlePress = () => {
    if (onPress) {
      onPress(budget);
    }
  };

  const handleEdit = () => {
    if (onEdit) {
      onEdit(budget);
    }
  };

  const handleDelete = () => {
    if (onDelete) {
      onDelete(budget.id);
    }
  };

  const getProgressBarColor = () => {
    if (isOverBudget) return theme.colors.error;
    if (spentPercentage > 80) return theme.colors.warning;
    return theme.colors.primary;
  };

  return (
    <TouchableOpacity style={styles.container} onPress={handlePress} activeOpacity={0.7}>
      <View style={styles.header}>
        <View style={styles.titleContainer}>
          <Text style={styles.category}>{budget.category}</Text>
          <Text style={styles.period}>{budget.period}</Text>
        </View>
        
        <View style={styles.actions}>
          {onEdit && (
            <TouchableOpacity onPress={handleEdit} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
              <MaterialIcons name="edit" size={20} color={theme.colors.textSecondary} />
            </TouchableOpacity>
          )}
          {onDelete && (
            <TouchableOpacity onPress={handleDelete} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
              <MaterialIcons name="delete" size={20} color={theme.colors.error} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      <View style={styles.amounts}>
        <Text style={styles.spent}>
          Spent: <Text style={[styles.spentAmount, isOverBudget && { color: theme.colors.error }]}>
            {formatCurrency(budget.spent)}
          </Text>
        </Text>
        <Text style={styles.total}>of {formatCurrency(budget.amount)}</Text>
      </View>

      <View style={styles.progressContainer}>
        <View style={styles.progressBar}>
          <View
            style={[
              styles.progressFill,
              {
                width: `${spentPercentage}%`,
                backgroundColor: getProgressBarColor(),
              },
            ]}
          />
        </View>
        <Text style={[styles.percentage, isOverBudget && { color: theme.colors.error }]}>
          {spentPercentage.toFixed(0)}%
        </Text>
      </View>

      {isOverBudget && (
        <View style={styles.warningContainer}>
          <MaterialIcons name="warning" size={16} color={theme.colors.error} />
          <Text style={styles.warningText}>Over budget!</Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.surface,
    borderRadius: 12,
    padding: 16,
    marginVertical: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  titleContainer: {
    flex: 1,
  },
  category: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.text,
    textTransform: 'capitalize',
    marginBottom: 2,
  },
  period: {
    fontSize: 12,
    color: theme.colors.textSecondary,
    textTransform: 'capitalize',
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
  },
  amounts: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  spent: {
    fontSize: 14,
    color: theme.colors.textSecondary,
  },
  spentAmount: {
    fontWeight: '600',
    color: theme.colors.text,
  },
  total: {
    fontSize: 14,
    color: theme.colors.textSecondary,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  progressBar: {
    flex: 1,
    height: 6,
    backgroundColor: theme.colors.background,
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
  },
  percentage: {
    fontSize: 12,
    fontWeight: '600',
    color: theme.colors.textSecondary,
    minWidth: 32,
    textAlign: 'right',
  },
  warningContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    gap: 4,
  },
  warningText: {
    fontSize: 12,
    color: theme.colors.error,
    fontWeight: '500',
  },
});
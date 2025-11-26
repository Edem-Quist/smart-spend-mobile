import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { ExpenseByCategory } from '../types';
import { theme } from '../theme';

interface PieChartComponentProps {
  data: ExpenseByCategory[];
}

const screenWidth = Dimensions.get('window').width;

export function PieChartComponent({ data }: PieChartComponentProps) {
  const chartData = data.map((item, index) => ({
    name: item.category,
    amount: item.amount,
    color: getCategoryColor(index),
    legendFontColor: theme.colors.text,
    legendFontSize: 12,
  }));

  const chartConfig = {
    backgroundGradientFrom: theme.colors.surface,
    backgroundGradientTo: theme.colors.surface,
    color: (opacity = 1) => `rgba(66, 165, 245, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
  };

  if (data.length === 0) {
    return (
      <View style={styles.container}>
        <Text style={styles.noDataText}>No expense data available</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.chartTitle}>Expense Categories</Text>
      {data.map((item, index) => (
        <View key={item.category} style={styles.categoryRow}>
          <View style={[styles.colorDot, { backgroundColor: getCategoryColor(index) }]} />
          <Text style={styles.categoryText}>{item.category}: ${item.amount.toFixed(2)}</Text>
        </View>
      ))}
    </View>
  );
}

function getCategoryColor(index: number): string {
  const colors = [
    '#FF6B6B', // Red
    '#4ECDC4', // Teal
    '#45B7D1', // Blue
    '#96CEB4', // Green
    '#FECA57', // Yellow
    '#FF9FF3', // Pink
    '#54A0FF', // Light Blue
    '#5F27CD', // Purple
  ];
  
  return colors[index % colors.length];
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
  chartTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: 12,
    textAlign: 'center',
  },
  categoryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 4,
  },
  colorDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 8,
  },
  categoryText: {
    fontSize: 14,
    color: theme.colors.text,
    textTransform: 'capitalize',
  },
  noDataText: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    textAlign: 'center',
    fontStyle: 'italic',
  },
});
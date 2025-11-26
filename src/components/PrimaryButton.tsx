import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Button } from 'react-native-paper';
import { theme } from '../theme';

interface PrimaryButtonProps {
  title: string;
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
  variant?: 'filled' | 'outline' | 'danger';
  fullWidth?: boolean;
  style?: any;
  textStyle?: any;
  leftIcon?: string;
}

export const PrimaryButton: React.FC<PrimaryButtonProps> = ({
  title,
  onPress,
  loading = false,
  disabled = false,
  variant = 'filled',
  fullWidth = false,
  style,
  textStyle,
  leftIcon
}) => {
  const buttonStyle = [
    styles.button,
    variant === 'outline' && styles.outlineButton,
    variant === 'danger' && styles.dangerButton,
    fullWidth && styles.fullWidth,
    disabled && styles.disabled,
    style
  ];

  const textStyles = [
    styles.text,
    variant === 'outline' && styles.outlineText,
    variant === 'danger' && styles.dangerText,
    disabled && styles.disabledText,
    textStyle
  ];

  return (
    <Button
      mode={variant === 'outline' ? 'outlined' : 'contained'}
      onPress={onPress}
      loading={loading}
      disabled={disabled}
      style={buttonStyle}
      labelStyle={textStyles}
      buttonColor={
        variant === 'outline' ? 'transparent' : 
        variant === 'danger' ? theme.colors.error : 
        theme.colors.primary
      }
      textColor={
        variant === 'outline' ? theme.colors.primary : 
        variant === 'danger' ? theme.colors.surface : 
        theme.colors.surface
      }
    >
      {title}
    </Button>
  );
};

const styles = StyleSheet.create({
  button: {
    borderRadius: 12,
    paddingVertical: 8,
  },
  outlineButton: {
    borderColor: theme.colors.primary,
    borderWidth: 2,
  },
  fullWidth: {
    width: '100%',
  },
  disabled: {
    opacity: 0.6,
  },
  text: {
    fontSize: 16,
    fontWeight: '600',
  },
  outlineText: {
    color: theme.colors.primary,
  },
  dangerButton: {
    backgroundColor: theme.colors.error,
  },
  dangerText: {
    color: theme.colors.surface,
  },
  disabledText: {
    color: theme.colors.textSecondary,
  },
});
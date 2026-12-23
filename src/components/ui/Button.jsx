import React from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { Lock } from 'lucide-react-native';
import { radius, spacing } from '../../theme';
import { PressableScale } from '../motion/PressableScale';
import { AppText } from './AppText';

// Preview button: solid plum primary, lavender secondary, white outline.
// Same props as before, plus optional rightIcon.
const variantStyles = {
  primary: { bg: '#352F44', border: '#352F44', text: '#FFFFFF' },
  secondary: { bg: '#E9E6F0', border: '#E9E6F0', text: '#352F44' },
  outline: { bg: '#FFFFFF', border: '#CFC9DC', text: '#352F44' },
  ghost: { bg: 'transparent', border: 'transparent', text: '#352F44' },
  danger: { bg: '#DC2626', border: '#DC2626', text: '#FFFFFF' },
  success: { bg: '#15803D', border: '#15803D', text: '#FFFFFF' },
};

export function Button({
  title, onPress, variant = 'primary', loading = false, disabled = false,
  locked = false, leftIcon, rightIcon, style,
}) {
  const palette = variantStyles[variant] ?? variantStyles.primary;
  const isDisabled = disabled || loading;
  return (
    <PressableScale
      onPress={onPress}
      disabled={isDisabled}
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      style={[
        styles.base,
        { backgroundColor: palette.bg, borderColor: palette.border, opacity: isDisabled ? 0.55 : 1 },
        style ?? {},
      ]}
    >
      {loading ? (
        <ActivityIndicator size="small" color={palette.text} />
      ) : (
        <View style={styles.row}>
          {locked ? <Lock size={16} color={palette.text} /> : leftIcon}
          <AppText variant="body" weight="semibold" color={palette.text} numberOfLines={1}>
            {title}
          </AppText>
          {rightIcon}
        </View>
      )}
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: 52,
    borderRadius: radius.md,
    borderWidth: 1,
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing.xs },
});

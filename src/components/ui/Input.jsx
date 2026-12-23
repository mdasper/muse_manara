import React, { useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import { colors, getFontFamily, radius, spacing } from '../../theme';
import { useAppStore } from '../../store/useAppStore';
import { AppText } from './AppText';

// Labelled field: small semibold label above a white 52px box, plum focus
// border, red error text below. Same props as before, plus optional helperText.
export function Input({ label, error, helperText, leftIcon, rightIcon, containerStyle, style, ...rest }) {
  const [focused, setFocused] = useState(false);
  const language = useAppStore((s) => s.language);
  const borderColor = error ? colors.danger : focused ? colors.primary : colors.border;
  return (
    <View style={[styles.wrapper, containerStyle]}>
      {label ? (
        <AppText
          variant="label"
          color={error ? colors.danger : colors.textSecondary}
          style={styles.label}
        >
          {label}
        </AppText>
      ) : null}
      <View style={[styles.box, { borderColor }]}>
        {leftIcon ? <View style={styles.iconLeft}>{leftIcon}</View> : null}
        <TextInput
          placeholderTextColor={colors.textMuted}
          onFocus={(e) => { setFocused(true); rest.onFocus?.(e); }}
          onBlur={(e) => { setFocused(false); rest.onBlur?.(e); }}
          style={[styles.input, { fontFamily: getFontFamily(language, 'regular') }, style]}
          {...rest}
        />
        {rightIcon ? <View style={styles.iconRight}>{rightIcon}</View> : null}
      </View>
      {error ? (
        <AppText variant="caption" color={colors.danger} style={styles.note}>{error}</AppText>
      ) : helperText ? (
        <AppText variant="caption" color={colors.textMuted} style={styles.note}>{helperText}</AppText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { marginBottom: spacing.md },
  label: { marginBottom: 6 },
  box: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderRadius: radius.md,
    minHeight: 52,
    paddingHorizontal: spacing.md,
  },
  iconLeft: { marginRight: spacing.xs },
  iconRight: { marginLeft: spacing.xs },
  input: { flex: 1, fontSize: 15, color: colors.textPrimary, paddingVertical: 12 },
  note: { marginTop: 5 },
});

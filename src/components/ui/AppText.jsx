import React from 'react';
import { Text } from 'react-native';
import { getFontFamily, typography, useTheme } from '../../theme';
import { useAppStore } from '../../store/useAppStore';

const DISPLAY_VARIANTS = new Set(['display', 'title', 'heading']);

export function AppText({ variant = 'body', weight, color, style, children, ...rest }) {
  const { colors } = useTheme();
  const language = useAppStore((s) => s.language);
  const baseStyle = typography[variant] ?? typography.body;
  const resolvedWeight = weight ??
    (variant === 'display' || variant === 'title'
      ? 'bold'
      : variant === 'heading' || variant === 'label'
        ? 'semibold'
        : variant === 'caption'
          ? 'medium'
          : 'regular');
  const computed = {
    ...baseStyle,
    fontFamily: getFontFamily(language, resolvedWeight, DISPLAY_VARIANTS.has(variant)),
    color: color ?? colors.textPrimary,
  };
  return (
    <Text style={[computed, style]} {...rest}>
      {children}
    </Text>
  );
}

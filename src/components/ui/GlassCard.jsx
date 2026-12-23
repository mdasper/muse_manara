import React from 'react';
import { StyleSheet, View } from 'react-native';
import { shadows, spacing, useTheme } from '../../theme';

// Legacy name kept for existing imports. No glass/blur any more: this is a
// plain white card (hero = solid plum panel, alert = soft amber tint).
export function GlassCard({ variant = 'tile', children, style, padded = true }) {
  const { colors } = useTheme();
  const borderRadius = variant === 'hero' ? 24 : variant === 'pill' ? 14 : 20;
  const backgroundColor =
    variant === 'hero' ? '#352F44' : variant === 'alert' ? colors.amberTint : colors.surface;
  const borderColor = variant === 'hero' ? '#352F44' : colors.borderLight;

  return (
    <View
      style={[
        styles.card,
        { borderRadius, borderColor, backgroundColor },
        padded && styles.padded,
        style,
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { borderWidth: 1, ...shadows.sm },
  padded: { padding: spacing.md + 2 },
});

import React from 'react';
import { StyleSheet, View } from 'react-native';
import { ChevronRight } from 'lucide-react-native';
import { spacing, useTheme } from '../../theme';
import { PressableScale } from '../motion/PressableScale';
import { AppText } from './AppText';

// Preview list row: (caller-supplied) icon in a soft tinted square, semibold
// title, muted subtitle, right slot. Same props, plus optional showChevron.
export function ListItem({ title, subtitle, left, right, onPress, style, showChevron = false }) {
  const { colors } = useTheme();
  const content = (
    <View style={[styles.row, { backgroundColor: colors.surface }, style]}>
      {left ? <View style={styles.left}>{left}</View> : null}
      <View style={styles.center}>
        <AppText variant="body" weight="semibold" numberOfLines={1}>{title}</AppText>
        {subtitle ? (
          <AppText variant="small" color={colors.textSecondary} numberOfLines={1} style={{ marginTop: 1 }}>
            {subtitle}
          </AppText>
        ) : null}
      </View>
      {right ? <View style={styles.right}>{right}</View> : null}
      {showChevron ? <ChevronRight size={18} color={colors.textMuted} /> : null}
    </View>
  );
  if (onPress) {
    return (
      <PressableScale onPress={onPress} accessibilityRole="button">
        {content}
      </PressableScale>
    );
  }
  return content;
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 62,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    gap: spacing.sm,
  },
  left: { justifyContent: 'center' },
  center: { flex: 1, minWidth: 0 },
  right: { justifyContent: 'center', alignItems: 'flex-end' },
});

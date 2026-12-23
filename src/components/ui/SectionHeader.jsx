import React from 'react';
import { StyleSheet, View } from 'react-native';
import { ChevronRight } from 'lucide-react-native';
import { colors, spacing } from '../../theme';
import { AppText } from './AppText';
import { PressableScale } from '../motion/PressableScale';

export function Divider({ style }) {
  return <View style={[styles.divider, style]} />;
}

// Section title left, plum "See all" action right. Same props as before,
// plus optional style.
export function SectionHeader({ title, actionLabel, onActionPress, style }) {
  return (
    <View style={[styles.section, style]}>
      <AppText variant="heading" numberOfLines={1} style={{ flex: 1 }}>{title}</AppText>
      {actionLabel && onActionPress ? (
        <PressableScale onPress={onActionPress} accessibilityRole="button" style={styles.action}>
          <AppText variant="small" weight="semibold" color={colors.primary}>{actionLabel}</AppText>
          <ChevronRight size={15} color={colors.primary} />
        </PressableScale>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  divider: { height: 1, backgroundColor: colors.border, marginVertical: spacing.sm },
  section: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
    gap: spacing.sm,
  },
  action: { flexDirection: 'row', alignItems: 'center', gap: 1, paddingVertical: 4 },
});

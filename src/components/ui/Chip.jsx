import React from 'react';
import { StyleSheet } from 'react-native';
import { spacing } from '../../theme';
import { PressableScale } from '../motion/PressableScale';
import { AppText } from './AppText';

// Filter chip: white with lavender border, solid plum when selected.
export function Chip({ label, selected = false, onPress, style }) {
  return (
    <PressableScale
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected }}
      style={[
        styles.chip,
        {
          backgroundColor: selected ? '#352F44' : '#FFFFFF',
          borderColor: selected ? '#352F44' : '#E6E2EE',
        },
        style ?? {},
      ]}
    >
      <AppText variant="small" weight="semibold" color={selected ? '#FFFFFF' : '#5C5470'} numberOfLines={1}>
        {label}
      </AppText>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  chip: {
    minHeight: 36,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: 9999,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

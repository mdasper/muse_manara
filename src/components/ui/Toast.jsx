import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { SlideInUp, SlideOutUp } from 'react-native-reanimated';
import { CheckCircle2, AlertCircle, Info } from 'lucide-react-native';
import { colors, durations, shadows, spacing } from '../../theme';
import { AppText } from './AppText';

// White toast card with a tinted status icon square; colour only in the icon.
export function Toast({ visible, message, type = 'success', onHide, durationMs = 2600 }) {
  useEffect(() => {
    if (!visible || !onHide) return undefined;
    const timer = setTimeout(onHide, durationMs);
    return () => clearTimeout(timer);
  }, [visible, onHide, durationMs]);

  if (!visible) return null;

  const palette = type === 'success'
    ? { tint: colors.successTint, icon: <CheckCircle2 size={18} color={colors.success} /> }
    : type === 'error'
      ? { tint: colors.dangerTint, icon: <AlertCircle size={18} color={colors.danger} /> }
      : { tint: '#E9E6F0', icon: <Info size={18} color={colors.primary} /> };

  return (
    <Animated.View
      entering={SlideInUp.duration(durations.standard)}
      exiting={SlideOutUp.duration(durations.micro)}
      style={styles.toast}
    >
      <View style={styles.row}>
        <View style={[styles.iconBox, { backgroundColor: palette.tint }]}>{palette.icon}</View>
        <AppText variant="small" weight="semibold" style={{ flex: 1 }}>{message}</AppText>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  toast: {
    position: 'absolute',
    top: 52,
    left: spacing.screen,
    right: spacing.screen,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E6E2EE',
    borderRadius: 16,
    padding: spacing.sm,
    zIndex: 999,
    ...shadows.md,
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  iconBox: {
    width: 34, height: 34, borderRadius: 11,
    alignItems: 'center', justifyContent: 'center',
  },
});

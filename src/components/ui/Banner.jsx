import React from 'react';
import { StyleSheet, View } from 'react-native';
import { AlertTriangle, CheckCircle2, Info, XCircle } from 'lucide-react-native';
import { colors, radius, spacing } from '../../theme';
import { AppText } from './AppText';

// Soft tinted notice row. Variants: info (default), warning, success, danger.
const VARIANTS = {
  info: { bg: colors.infoTint, fg: colors.info, Icon: Info },
  warning: { bg: colors.warningTint, fg: colors.warning, Icon: AlertTriangle },
  success: { bg: colors.successTint, fg: colors.success, Icon: CheckCircle2 },
  danger: { bg: colors.dangerTint, fg: colors.danger, Icon: XCircle },
  error: { bg: colors.dangerTint, fg: colors.danger, Icon: XCircle },
};

export function Banner({ message, variant = 'info', style }) {
  const { bg, fg, Icon } = VARIANTS[variant] ?? VARIANTS.info;
  return (
    <View style={[styles.banner, { backgroundColor: bg }, style]}>
      <View style={[styles.iconBox, { backgroundColor: '#FFFFFF' }]}>
        <Icon size={17} color={fg} />
      </View>
      <AppText variant="small" weight="medium" color="#2A2438" style={{ flex: 1 }}>
        {message}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.sm,
    borderRadius: radius.lg,
    gap: spacing.sm,
  },
  iconBox: {
    width: 34, height: 34, borderRadius: 11,
    alignItems: 'center', justifyContent: 'center',
  },
});

import React from 'react';
import { StyleSheet, View } from 'react-native';
import { spacing, typography, useTheme } from '../../theme';
import { CountUp } from '../motion/CountUp';
import { AppText } from './AppText';
import { Card } from './Card';

// Preview stat card: icon in a soft tinted square, muted label, large plum
// number, muted subtitle. Same props as before.
export function StatCard({ label, value, prefix = '', suffix = '', subtitle, accentColor, icon, style }) {
  const { colors } = useTheme();
  const resolvedAccent = accentColor ?? colors.textPrimary;
  return (
    <Card style={style}>
      <View style={styles.top}>
        {icon ? <View style={styles.iconBox}>{icon}</View> : null}
        <AppText variant="small" weight="medium" color={colors.textSecondary} numberOfLines={2} style={{ flex: 1 }}>
          {label}
        </AppText>
      </View>
      <CountUp
        value={value}
        prefix={prefix}
        suffix={suffix}
        style={{ ...typography.title, fontSize: 26, lineHeight: 32, color: resolvedAccent, marginTop: spacing.sm }}
      />
      {subtitle ? (
        <AppText variant="caption" color={colors.textMuted} style={{ marginTop: 3 }}>
          {subtitle}
        </AppText>
      ) : null}
    </Card>
  );
}

const styles = StyleSheet.create({
  top: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs + 2 },
  iconBox: {
    width: 38, height: 38, borderRadius: 12,
    backgroundColor: '#E9E6F0',
    alignItems: 'center', justifyContent: 'center',
  },
});

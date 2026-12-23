import React from 'react';
import { StyleSheet, View } from 'react-native';
import { colors, spacing } from '../../theme';
import { AppText } from './AppText';
import { Button } from './Button';
import { Illustration } from './Illustrations';

// Centred empty state: flat illustration, heading, muted line, optional CTA.
export function EmptyState({ title, subtitle, icon, illustration = 'empty-properties', ctaLabel, onCtaPress, style }) {
  return (
    <View style={[styles.container, style]}>
      {icon ? <View style={styles.iconBox}>{icon}</View> : <Illustration name={illustration} size={96} />}
      <AppText variant="heading" style={styles.title}>{title}</AppText>
      {subtitle ? (
        <AppText variant="small" color={colors.textSecondary} style={styles.sub}>{subtitle}</AppText>
      ) : null}
      {ctaLabel && onCtaPress ? (
        <Button title={ctaLabel} onPress={onCtaPress} style={styles.cta} />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', justifyContent: 'center', padding: spacing.xl },
  iconBox: {
    width: 72, height: 72, borderRadius: 20,
    backgroundColor: '#E9E6F0',
    alignItems: 'center', justifyContent: 'center',
    marginBottom: spacing.md,
  },
  title: { textAlign: 'center', marginTop: spacing.md },
  sub: { textAlign: 'center', marginTop: 6, maxWidth: 300 },
  cta: { marginTop: spacing.lg, minWidth: 180 },
});

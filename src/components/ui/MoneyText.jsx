import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import { getFontFamily } from '../../theme/typography';
import { useAppStore } from '../../store/useAppStore';

// Tabular rupee amount: small muted symbol, large plum figure.
export function MoneyText({ amount, size = 24, color, style }) {
  const { colors } = useTheme();
  const language = useAppStore((s) => s.language);
  const resolvedColor = color ?? colors.text;
  const formatted = Math.round(amount ?? 0).toLocaleString('en-IN');
  return (
    <View style={styles.row}>
      <Text
        style={{
          fontSize: Math.round(size * 0.62),
          lineHeight: Math.round(size * 1.15),
          fontFamily: getFontFamily(language, 'semibold'),
          color: colors.textSecondary,
          marginRight: 2,
        }}
      >
        ₹
      </Text>
      <Text
        style={[
          {
            fontSize: size,
            lineHeight: Math.round(size * 1.2),
            fontFamily: getFontFamily(language, 'bold', true),
            color: resolvedColor,
            fontVariant: ['tabular-nums'],
          },
          style,
        ]}
      >
        {formatted}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'baseline' },
});

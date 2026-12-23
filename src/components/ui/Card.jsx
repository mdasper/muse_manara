import React from 'react';
import { StyleSheet, View } from 'react-native';
import { shadows, useTheme } from '../../theme';

// Plain white card on ivory: radius 20, hairline lavender border, soft shadow.
export function Card({ children, style, padded = true }) {
  const { colors } = useTheme();
  return (
    <View
      style={[
        styles.card,
        { backgroundColor: colors.surface, borderColor: colors.borderLight },
        padded && styles.padded,
        style,
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: 20, borderWidth: 1, ...shadows.sm },
  padded: { padding: 18 },
});

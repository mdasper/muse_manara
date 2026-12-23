import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Lock } from 'lucide-react-native';
import { spacing } from '../../theme';
import { AppText } from './AppText';

export function Tooltip({ text, visible = true }) {
  if (!visible) return null;
  return (
    <View style={styles.tip}>
      <Lock size={12} color="#FFFFFF" />
      <AppText variant="caption" weight="semibold" color="#FFFFFF">{text}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  tip: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: '#2A2438',
    paddingHorizontal: spacing.xs + 2,
    paddingVertical: 5,
    borderRadius: 10,
    gap: 5,
  },
});

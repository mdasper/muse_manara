import React from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { SlideInUp, SlideOutUp } from 'react-native-reanimated';
import { WifiOff } from 'lucide-react-native';
import { durations, spacing } from '../../theme';
import { AppText } from './AppText';

// Solid plum strip (status red is reserved for errors).
export function OfflineBanner({ offline }) {
  if (!offline) return null;
  return (
    <Animated.View
      entering={SlideInUp.duration(durations.standard)}
      exiting={SlideOutUp.duration(durations.micro)}
      style={styles.banner}
    >
      <View style={styles.row}>
        <WifiOff size={15} color="#E6C068" />
        <AppText variant="caption" weight="semibold" color="#FFFFFF">
          You are offline. Changes will sync when reconnected.
        </AppText>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  banner: {
    backgroundColor: '#352F44',
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
    alignItems: 'center',
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
});

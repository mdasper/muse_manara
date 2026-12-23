import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeInDown, FadeOutDown } from 'react-native-reanimated';
import { Plus, X } from 'lucide-react-native';
import { durations, shadows, spacing } from '../../theme';
import { PressableScale } from '../motion/PressableScale';
import { AppText } from './AppText';

// Plum squircle action button; expanded actions are plain white rows with a
// tinted icon square. Same props: actions [{key,label,icon,onPress}].
export function FAB({ actions }) {
  const [open, setOpen] = useState(false);
  return (
    <View style={styles.container} pointerEvents="box-none">
      {open ? (
        <View style={styles.menu}>
          {actions.map((act, idx) => (
            <Animated.View
              key={act.key}
              entering={FadeInDown.duration(durations.micro).delay(idx * 40)}
              exiting={FadeOutDown.duration(durations.micro)}
            >
              <PressableScale
                onPress={() => { setOpen(false); act.onPress(); }}
                accessibilityRole="button"
                accessibilityLabel={act.label}
                style={styles.menuItem}
              >
                <AppText variant="small" weight="semibold">{act.label}</AppText>
                <View style={styles.miniIcon}>{act.icon}</View>
              </PressableScale>
            </Animated.View>
          ))}
        </View>
      ) : null}

      <PressableScale
        onPress={() => setOpen((o) => !o)}
        accessibilityRole="button"
        accessibilityLabel={open ? 'Close actions' : 'Open actions'}
        accessibilityState={{ expanded: open }}
        style={styles.fab}
      >
        {open ? <X size={24} color="#FFFFFF" /> : <Plus size={24} color="#FFFFFF" />}
      </PressableScale>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    right: spacing.screen,
    bottom: spacing.lg,
    alignItems: 'flex-end',
  },
  menu: { marginBottom: spacing.sm, gap: spacing.xs, alignItems: 'flex-end' },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E6E2EE',
    paddingVertical: 8,
    paddingLeft: 16,
    paddingRight: 8,
    borderRadius: 16,
    gap: spacing.sm,
    ...shadows.md,
  },
  miniIcon: {
    width: 34, height: 34, borderRadius: 11,
    backgroundColor: '#E9E6F0',
    alignItems: 'center', justifyContent: 'center',
  },
  fab: {
    width: 56, height: 56, borderRadius: 18,
    backgroundColor: '#352F44',
    alignItems: 'center', justifyContent: 'center',
    ...shadows.md,
  },
});

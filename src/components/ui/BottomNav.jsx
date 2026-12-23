import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, spacing } from '../../theme';
import { haptics } from '../../utils/haptics';
import { PressableScale } from '../motion/PressableScale';
import { AppText } from './AppText';

// Clean bottom tab bar: flat white, hairline top border, active tab gets a
// soft lavender pill behind its icon and a plum label. Nothing floats.
// Same props as before: items [{key,label,icon(active),badgeCount}].
export function BottomNav({ items, activeKey, onSelect }) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.bar, { paddingBottom: Math.max(insets.bottom, spacing.xs) }]}>
      {items.map((item) => {
        const active = item.key === activeKey;
        return (
          <PressableScale
            key={item.key}
            onPress={() => { haptics.select(); onSelect(item.key); }}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
            accessibilityLabel={item.label}
            style={styles.item}
          >
            <View style={[styles.iconPill, active && styles.iconPillActive]}>
              {item.icon(active)}
              {item.badgeCount && item.badgeCount > 0 ? (
                <View style={styles.badge}>
                  <AppText variant="caption" color="#FFFFFF" style={styles.badgeText}>
                    {item.badgeCount}
                  </AppText>
                </View>
              ) : null}
            </View>
            <AppText
              variant="caption"
              weight={active ? 'bold' : 'medium'}
              color={active ? colors.primary : colors.textMuted}
              numberOfLines={1}
            >
              {item.label}
            </AppText>
          </PressableScale>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E6E2EE',
    paddingTop: spacing.xs,
    paddingHorizontal: spacing.xs,
  },
  item: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 3, paddingVertical: 2 },
  iconPill: {
    minWidth: 52,
    height: 30,
    borderRadius: 9999,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  iconPillActive: { backgroundColor: '#E9E6F0' },
  badge: {
    position: 'absolute',
    top: -3,
    right: 6,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: colors.danger,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  badgeText: { fontSize: 10, lineHeight: 12, fontWeight: '700' },
});

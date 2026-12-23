import React from 'react';
import { StyleSheet, View } from 'react-native';
import { colors, spacing } from '../../theme';
import { FadeInStagger } from '../motion/FadeInStagger';
import { AppText } from './AppText';

// Clean rail timeline: plum/status dot in a soft ring, hairline connector.
export function Timeline({ items }) {
  return (
    <View>
      {items.map((item, idx) => {
        const dotColor = item.color ?? colors.primary;
        const isLast = idx === items.length - 1;
        return (
          <FadeInStagger key={item.id} index={idx}>
            <View style={styles.row}>
              <View style={styles.rail}>
                <View style={[styles.dotRing, { backgroundColor: '#E9E6F0' }]}>
                  <View style={[styles.dot, { backgroundColor: dotColor }]} />
                </View>
                {!isLast ? <View style={styles.line} /> : null}
              </View>
              <View style={styles.content}>
                <AppText variant="body" weight="semibold">{item.title}</AppText>
                {item.subtitle ? (
                  <AppText variant="small" color={colors.textSecondary} style={{ marginTop: 1 }}>
                    {item.subtitle}
                  </AppText>
                ) : null}
                {item.time ? (
                  <AppText variant="caption" color={colors.textMuted} style={{ marginTop: 3 }}>
                    {item.time}
                  </AppText>
                ) : null}
              </View>
            </View>
          </FadeInStagger>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: spacing.sm },
  rail: { alignItems: 'center', width: 20 },
  dotRing: {
    width: 20, height: 20, borderRadius: 10,
    alignItems: 'center', justifyContent: 'center',
  },
  dot: { width: 8, height: 8, borderRadius: 4 },
  line: { width: 2, flex: 1, backgroundColor: colors.border, marginVertical: 4 },
  content: { flex: 1, paddingBottom: spacing.lg },
});

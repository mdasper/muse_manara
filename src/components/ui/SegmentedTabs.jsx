import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { PressableScale } from '../motion/PressableScale';
import { AppText } from './AppText';

// Small segmented pill: lavender track, solid plum active segment.
// More than four tabs scroll as chips. Same props as before.
export function SegmentedTabs({ tabs, activeKey, onChange, style }) {
  if (tabs.length > 4) {
    return (
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={style}
        contentContainerStyle={styles.scrollRow}
      >
        {tabs.map((tab) => {
          const isActive = tab.key === activeKey;
          return (
            <PressableScale
              key={tab.key}
              onPress={() => onChange(tab.key)}
              accessibilityRole="button"
              accessibilityState={{ selected: isActive }}
              style={[styles.scrollTab, isActive && styles.scrollTabActive]}
            >
              <AppText
                variant="small"
                weight="semibold"
                color={isActive ? '#FFFFFF' : '#5C5470'}
                numberOfLines={1}
              >
                {tab.label}
              </AppText>
            </PressableScale>
          );
        })}
      </ScrollView>
    );
  }

  return (
    <View style={[styles.track, style]}>
      {tabs.map((tab) => {
        const isActive = tab.key === activeKey;
        return (
          <PressableScale
            key={tab.key}
            onPress={() => onChange(tab.key)}
            accessibilityRole="button"
            accessibilityState={{ selected: isActive }}
            style={[styles.segment, isActive && styles.segmentActive]}
          >
            <AppText
              variant="small"
              weight="semibold"
              color={isActive ? '#FFFFFF' : '#5C5470'}
              numberOfLines={1}
            >
              {tab.label}
            </AppText>
          </PressableScale>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    flexDirection: 'row',
    backgroundColor: '#F4F2F8',
    borderRadius: 14,
    padding: 4,
    gap: 4,
  },
  segment: {
    flex: 1,
    minHeight: 38,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  segmentActive: { backgroundColor: '#352F44' },
  scrollRow: { flexDirection: 'row', gap: 8, paddingVertical: 2, paddingRight: 8 },
  scrollTab: {
    minHeight: 36,
    paddingHorizontal: 16,
    borderRadius: 9999,
    borderWidth: 1,
    borderColor: '#E6E2EE',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollTabActive: { backgroundColor: '#352F44', borderColor: '#352F44' },
});

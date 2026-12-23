import React, { useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { ChevronDown, Check } from 'lucide-react-native';
import { colors, radius, spacing } from '../../theme';
import { PressableScale } from '../motion/PressableScale';
import { SlideUpSheet } from '../motion/SlideUpSheet';
import { AppText } from './AppText';

// Same labelled-field look as Input; options open in a clean white sheet with
// the selected row on a lavender tint. Same props, plus optional leftIcon.
export function Select({ label, value, options, placeholder = 'Select an option', onChange, error, leftIcon }) {
  const [open, setOpen] = useState(false);
  const selected = options.find((o) => o.value === value);
  return (
    <View style={styles.wrapper}>
      {label ? (
        <AppText variant="label" color={error ? colors.danger : colors.textSecondary} style={styles.label}>
          {label}
        </AppText>
      ) : null}
      <PressableScale
        onPress={() => setOpen(true)}
        accessibilityRole="button"
        accessibilityLabel={label ?? placeholder}
        style={[styles.trigger, { borderColor: error ? colors.danger : colors.border }]}
      >
        {leftIcon}
        <AppText
          variant="body"
          color={selected ? colors.textPrimary : colors.textMuted}
          numberOfLines={1}
          style={{ flex: 1 }}
        >
          {selected ? selected.label : placeholder}
        </AppText>
        <ChevronDown size={18} color={colors.textSecondary} />
      </PressableScale>

      {error ? (
        <AppText variant="caption" color={colors.danger} style={{ marginTop: 5 }}>{error}</AppText>
      ) : null}

      <SlideUpSheet visible={open} onClose={() => setOpen(false)}>
        {label ? (
          <AppText variant="heading" style={{ marginBottom: spacing.md }}>{label}</AppText>
        ) : null}
        <FlatList
          data={options}
          keyExtractor={(item) => String(item.value)}
          style={{ maxHeight: 340 }}
          renderItem={({ item }) => {
            const isSelected = item.value === value;
            return (
              <PressableScale
                onPress={() => { onChange(item.value); setOpen(false); }}
                style={[styles.option, isSelected && styles.optionSelected]}
              >
                <View style={{ flex: 1 }}>
                  <AppText variant="body" weight={isSelected ? 'semibold' : 'regular'}>
                    {item.label}
                  </AppText>
                  {item.subtitle ? (
                    <AppText variant="caption" color={colors.textSecondary}>{item.subtitle}</AppText>
                  ) : null}
                </View>
                {isSelected ? (
                  <View style={styles.checkBox}>
                    <Check size={15} color="#FFFFFF" />
                  </View>
                ) : null}
              </PressableScale>
            );
          }}
        />
      </SlideUpSheet>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { marginBottom: spacing.md },
  label: { marginBottom: 6 },
  trigger: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderRadius: radius.md,
    minHeight: 52,
    paddingHorizontal: spacing.md,
    gap: spacing.xs,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: radius.md,
    marginBottom: 4,
    gap: spacing.sm,
  },
  optionSelected: { backgroundColor: '#E9E6F0' },
  checkBox: {
    width: 24, height: 24, borderRadius: 8,
    backgroundColor: '#352F44',
    alignItems: 'center', justifyContent: 'center',
  },
});

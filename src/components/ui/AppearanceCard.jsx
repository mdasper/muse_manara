import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Check } from 'lucide-react-native';
import { useAppStore } from '../../store/useAppStore';
import { useTheme } from '../../hooks/useTheme';
import { spacing } from '../../theme';
import { PressableScale } from '../motion/PressableScale';
import { AppText } from './AppText';
import { Card } from './Card';
import { Divider } from './SectionHeader';
import { Toggle } from './Toggle';

// Same store bindings as before; rows are clean label + toggle with hairlines,
// accent swatches show a check instead of a heavy ring.
const ACCENTS = [
  { key: 'royal', color: '#352F44', label: 'Royal' },
  { key: 'emerald', color: '#16A34A', label: 'Emerald' },
  { key: 'violet', color: '#7C3AED', label: 'Violet' },
  { key: 'rose', color: '#E11D48', label: 'Rose' },
  { key: 'amber', color: '#D97706', label: 'Amber' },
];

export function AppearanceCard() {
  const { colors } = useTheme();
  const {
    accentPreset, setAccentPreset, motionMode, setMotionMode,
    hapticsEnabled, setHapticsEnabled, effectsMode, setEffectsMode,
    textScale, setTextScale,
  } = useAppStore();

  const rows = [
    { label: 'Reduced Motion', value: motionMode === 'reduced', onChange: (v) => setMotionMode(v ? 'reduced' : 'full') },
    { label: 'Haptics', value: hapticsEnabled, onChange: setHapticsEnabled },
    { label: 'Minimal Effects (Low Tier)', value: effectsMode === 'minimal', onChange: (v) => setEffectsMode(v ? 'minimal' : 'auto') },
    { label: 'Large Text', value: textScale === 'large', onChange: (v) => setTextScale(v ? 'large' : 'default') },
  ];

  return (
    <Card>
      <AppText variant="heading">Appearance & Personalisation</AppText>

      <View style={{ marginTop: spacing.md, gap: 8 }}>
        <AppText variant="label" color={colors.textSecondary}>Accent Colour</AppText>
        <View style={styles.accentRow}>
          {ACCENTS.map((a) => {
            const selected = accentPreset === a.key;
            return (
              <PressableScale
                key={a.key}
                onPress={() => setAccentPreset(a.key)}
                accessibilityRole="button"
                accessibilityLabel={a.label}
                accessibilityState={{ selected }}
                style={[styles.swatch, { backgroundColor: a.color }]}
              >
                {selected ? <Check size={16} color="#FFFFFF" /> : <View />}
              </PressableScale>
            );
          })}
        </View>
      </View>

      <Divider style={{ marginVertical: spacing.md }} />

      {rows.map((row, idx) => (
        <View key={row.label}>
          <View style={styles.kv}>
            <AppText variant="body" style={{ flex: 1 }}>{row.label}</AppText>
            <Toggle value={row.value} onValueChange={row.onChange} />
          </View>
          {idx < rows.length - 1 ? <Divider style={{ marginVertical: 2 }} /> : null}
        </View>
      ))}
    </Card>
  );
}

const styles = StyleSheet.create({
  accentRow: { flexDirection: 'row', gap: spacing.sm },
  swatch: {
    width: 38, height: 38, borderRadius: 13,
    alignItems: 'center', justifyContent: 'center',
  },
  kv: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    minHeight: 48,
    gap: spacing.sm,
  },
});

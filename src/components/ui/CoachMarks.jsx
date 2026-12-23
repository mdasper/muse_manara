import React, { useState } from 'react';
import { Modal, StyleSheet, View } from 'react-native';
import Animated, { FadeIn, FadeOut, ZoomIn } from 'react-native-reanimated';
import { colors, durations, shadows, spacing } from '../../theme';
import { useAppStore } from '../../store/useAppStore';
import { AppText } from './AppText';
import { Button } from './Button';

const STEPS = [
  { title: 'Quick Overview', body: 'Tap any stat card or property to drill down into live details.' },
  { title: 'Switch Languages', body: 'Use the EN / தமிழ் button in the header anytime.' },
  { title: 'Role Actions', body: 'Everything stays synced across Admin, Manager, and Tenant.' },
];

// Plain scrim + white card with step dots. Same behaviour as before.
export function CoachMarks() {
  const hasSeenCoachMarks = useAppStore((s) => s.hasSeenCoachMarks);
  const setHasSeenCoachMarks = useAppStore((s) => s.setHasSeenCoachMarks);
  const [step, setStep] = useState(0);
  if (hasSeenCoachMarks) return null;
  const current = STEPS[step];
  const isLast = step === STEPS.length - 1;
  return (
    <Modal visible transparent animationType="none">
      <View style={styles.root}>
        <Animated.View
          entering={FadeIn.duration(durations.micro)}
          exiting={FadeOut.duration(durations.micro)}
          style={[StyleSheet.absoluteFill, { backgroundColor: colors.overlay }]}
        />
        <Animated.View entering={ZoomIn.duration(durations.standard)} style={styles.card}>
          <AppText variant="caption" weight="bold" color={colors.accent} style={{ letterSpacing: 1.5 }}>
            TIP {step + 1} OF {STEPS.length}
          </AppText>
          <AppText variant="heading" style={{ marginTop: 6, fontSize: 19 }}>{current.title}</AppText>
          <AppText variant="body" color={colors.textSecondary} style={styles.body}>
            {current.body}
          </AppText>
          <View style={styles.dots}>
            {STEPS.map((_, idx) => (
              <View
                key={String(idx)}
                style={[styles.dot, idx === step ? styles.dotActive : styles.dotIdle]}
              />
            ))}
          </View>
          <View style={styles.actions}>
            <Button title="Skip" variant="ghost" onPress={() => setHasSeenCoachMarks(true)} style={{ flex: 1 }} />
            <Button
              title={isLast ? 'Got it' : 'Next'}
              onPress={() => {
                if (isLast) setHasSeenCoachMarks(true);
                else setStep((s) => s + 1);
              }}
              style={{ flex: 1 }}
            />
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, justifyContent: 'center', padding: spacing.lg },
  card: { backgroundColor: '#FFFFFF', borderRadius: 24, padding: spacing.lg, ...shadows.lg },
  body: { marginTop: spacing.xs, marginBottom: spacing.md },
  dots: { flexDirection: 'row', gap: 6, marginBottom: spacing.lg },
  dot: { height: 7, borderRadius: 4 },
  dotActive: { width: 22, backgroundColor: '#352F44' },
  dotIdle: { width: 7, backgroundColor: '#DBD8E3' },
  actions: { flexDirection: 'row', gap: spacing.sm },
});

import React from 'react';
import { Modal, Pressable, StyleSheet, View } from 'react-native';
import Animated, { FadeIn, FadeOut, ZoomIn, ZoomOut } from 'react-native-reanimated';
import { colors, durations, shadows, spacing } from '../../theme';
import { AppText } from './AppText';
import { Button } from './Button';

// Plain plum scrim (no blur) + white radius-24 card, two clean actions.
export function Dialog({
  visible, title, message, confirmLabel = 'Confirm', cancelLabel = 'Cancel',
  destructive = false, onConfirm, onCancel,
}) {
  return (
    <Modal visible={visible} transparent animationType="none" onRequestClose={onCancel}>
      <View style={styles.root}>
        <Animated.View
          entering={FadeIn.duration(durations.micro)}
          exiting={FadeOut.duration(durations.micro)}
          style={StyleSheet.absoluteFill}
        >
          <Pressable
            style={[StyleSheet.absoluteFill, { backgroundColor: colors.overlay }]}
            onPress={onCancel}
            accessibilityLabel={cancelLabel}
          />
        </Animated.View>

        <Animated.View
          entering={ZoomIn.duration(durations.standard)}
          exiting={ZoomOut.duration(durations.micro)}
          style={styles.card}
        >
          <AppText variant="heading" style={{ fontSize: 19, lineHeight: 26 }}>{title}</AppText>
          {message ? (
            <AppText variant="body" color={colors.textSecondary} style={styles.msg}>{message}</AppText>
          ) : null}
          <View style={styles.actions}>
            <Button title={cancelLabel} variant="secondary" onPress={onCancel} style={{ flex: 1 }} />
            <Button
              title={confirmLabel}
              variant={destructive ? 'danger' : 'primary'}
              onPress={onConfirm}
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
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: spacing.lg,
    ...shadows.lg,
  },
  msg: { marginTop: spacing.xs, marginBottom: spacing.lg },
  actions: { flexDirection: 'row', gap: spacing.sm },
});

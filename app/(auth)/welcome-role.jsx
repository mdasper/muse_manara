import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import Animated, { FadeIn } from 'react-native-reanimated';
import { useAppStore } from '../../src/store/useAppStore';
import { durations, shadows, spacing } from '../../src/theme';
import { AppText, Avatar, StatusChip } from '../../src/components/ui';

// Clean ivory entrance: one white card with avatar, greeting and role pill.
// Routing/timing unchanged.
export default function RoleEntranceScreen() {
  const router = useRouter();
  const user = useAppStore((s) => s.user);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (user?.role === 'admin') router.replace('/(admin)');
      else if (user?.role === 'manager') router.replace('/(manager)');
      else if (user?.role === 'tenant') router.replace('/(tenant)');
      else router.replace('/(auth)/login');
    }, 1200);
    return () => clearTimeout(timer);
  }, [router, user]);

  return (
    <View style={styles.root}>
      <Animated.View entering={FadeIn.duration(durations.standard)} style={styles.card}>
        <Avatar name={user?.name ?? 'User'} size={80} />
        <AppText variant="title" color="#2A2438" style={styles.title}>
          Welcome back, {user?.name ?? 'User'}
        </AppText>
        <View style={{ marginTop: spacing.sm }}>
          <StatusChip status="active" label={(user?.role ?? 'admin').toUpperCase()} />
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#FAF9F6',
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.lg,
  },
  card: {
    width: '100%',
    maxWidth: 360,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EFECE5',
    borderRadius: 24,
    paddingVertical: spacing.xl,
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
    ...shadows.sm,
  },
  title: { textAlign: 'center', marginTop: spacing.md, lineHeight: 32 },
});

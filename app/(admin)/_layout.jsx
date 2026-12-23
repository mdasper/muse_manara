import { Redirect, Stack } from 'expo-router';
import { useAppStore } from '../../src/store/useAppStore';

// Admin stack shell — ivory preview background behind every admin screen.
export default function AdminLayout() {
  const user = useAppStore((s) => s.user);
  if (!user) return <Redirect href="/(auth)/login" />;
  if (user.role === 'manager') return <Redirect href="/(manager)" />;
  if (user.role === 'tenant') return <Redirect href="/(tenant)" />;
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
        animationDuration: 260,
        gestureEnabled: true,
        contentStyle: { backgroundColor: '#FAF9F6' },
      }}
    />
  );
}

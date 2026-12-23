import { Redirect, Stack } from 'expo-router';
import { useAppStore } from '../../src/store/useAppStore';

// Manager stack: ivory preview background behind every screen so transitions
// never flash a different colour. Auth/role redirect logic unchanged.
export default function ManagerLayout() {
  const user = useAppStore((s) => s.user);
  if (!user) return <Redirect href="/(auth)/login" />;
  if (user.role === 'admin') return <Redirect href="/(admin)" />;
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

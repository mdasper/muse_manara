import { Redirect, Stack, useSegments } from 'expo-router';
import { useAppStore } from '../../src/store/useAppStore';

// Preview auth screens (Welcome/Get Started/Choose Language/Login/OTP)
// live under (tenant) and must be reachable before sign-in.
const PREVIEW_AUTH = ['welcome', 'get-started', 'language', 'login', 'otp'];

export default function TenantLayout() {
  const user = useAppStore((s) => s.user);
  const segments = useSegments();
  const inPreviewAuth = PREVIEW_AUTH.includes(segments[1]);
  if (!user && !inPreviewAuth) return <Redirect href="/(auth)/login" />;
  if (user?.role === 'admin') return <Redirect href="/(admin)" />;
  if (user?.role === 'manager') return <Redirect href="/(manager)" />;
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

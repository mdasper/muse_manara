import { Stack } from 'expo-router';

// Auth stack: no headers, calm fade/slide transitions, ivory scene background
// so screens never flash a different colour between transitions.
export default function AuthLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: 'fade',
        animationDuration: 240,
        contentStyle: { backgroundColor: '#FAF9F6' },
      }}
    >
      <Stack.Screen name="splash" />
      <Stack.Screen name="welcome" />
      <Stack.Screen name="onboarding" options={{ animation: 'slide_from_right', animationDuration: 260 }} />
      <Stack.Screen name="welcome-role" options={{ animation: 'fade', animationDuration: 260 }} />
      <Stack.Screen name="login" options={{ animation: 'slide_from_right', animationDuration: 280, contentStyle: { backgroundColor: '#FFFFFF' } }} />
      <Stack.Screen name="language" options={{ animation: 'slide_from_right', animationDuration: 260 }} />
      <Stack.Screen name="otp" options={{ animation: 'slide_from_right', animationDuration: 260 }} />
    </Stack>
  );
}

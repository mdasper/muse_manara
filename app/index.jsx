import React from 'react';
import { View } from 'react-native';
import { Redirect } from 'expo-router';
import { useBootstrap } from '../src/hooks/useBootstrap';

// Bootstrap gate: hold on the ivory background (no white flash) until the
// target route is known, then redirect exactly as before.
export default function Index() {
  const { isReady, targetRoute } = useBootstrap();
  if (!isReady) return <View style={{ flex: 1, backgroundColor: '#FAF9F6' }} />;
  return <Redirect href={targetRoute} />;
}

import React from 'react';
import { StyleSheet } from 'react-native';
import { PressableScale } from '../motion/PressableScale';

// Icon in a soft tinted rounded square (preview list/header treatment).
export function IconButton({ icon, onPress, size = 40, backgroundColor = '#F4F2F8', style, accessibilityLabel }) {
  return (
    <PressableScale
      onPress={onPress}
      accessibilityLabel={accessibilityLabel}
      accessibilityRole="button"
      style={[
        styles.base,
        { width: size, height: size, borderRadius: Math.round(size * 0.32), backgroundColor },
        style ?? {},
      ]}
    >
      {icon}
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  base: { alignItems: 'center', justifyContent: 'center' },
});

import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Image } from 'expo-image';
import { AppText } from './AppText';

/**
 * AppImage: expo-image wrapper with memory+disk cache and 200ms cross-fade.
 * Fallback is a flat plum panel with a gold monogram (no gradient).
 */
export function AppImage({
  uri,
  monogram = 'M',
  style,
  contentFit = 'cover',
  recyclingKey,
  accessibilityLabel,
}) {
  const [failed, setFailed] = useState(false);

  if (!uri || failed) {
    return (
      <View
        style={[styles.fallback, style]}
        accessibilityLabel={accessibilityLabel ?? `${monogram} placeholder`}
      >
        <View style={styles.ring}>
          <AppText variant="title" weight="bold" color="#E6C068">
            {String(monogram).slice(0, 2).toUpperCase()}
          </AppText>
        </View>
      </View>
    );
  }

  return (
    <Image
      source={{ uri }}
      style={style}
      contentFit={contentFit}
      transition={200}
      cachePolicy="memory-disk"
      recyclingKey={recyclingKey}
      accessibilityLabel={accessibilityLabel}
      onError={() => setFailed(true)}
    />
  );
}

const styles = StyleSheet.create({
  fallback: {
    backgroundColor: '#352F44',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  ring: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 1.5,
    borderColor: 'rgba(230,192,104,0.75)',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

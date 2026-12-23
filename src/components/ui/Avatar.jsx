import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Image } from 'expo-image';
import { radius } from '../../theme';
import { AppText } from './AppText';

// Soft tinted initials avatar in the preview palette (plum / lavender / gold /
// status tints only). Same props as before, plus optional style.
const AVATAR_PALETTE = [
  { bg: '#E9E6F0', fg: '#352F44' },
  { bg: '#DBD8E3', fg: '#2A2438' },
  { bg: 'rgba(200,162,74,0.18)', fg: '#92600A' },
  { bg: 'rgba(21,128,61,0.12)', fg: '#15803D' },
  { bg: 'rgba(180,83,9,0.12)', fg: '#B45309' },
  { bg: '#F4F2F8', fg: '#5C5470' },
];

function pickPalette(name = '') {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = (hash * 31 + name.charCodeAt(i)) | 0;
  return AVATAR_PALETTE[Math.abs(hash) % AVATAR_PALETTE.length];
}

function initials(name = '') {
  const parts = String(name).trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return 'M';
  return parts.slice(0, 2).map((p) => p[0]).join('').toUpperCase();
}

export function Avatar({ name, uri, size = 44, backgroundColor, style }) {
  if (uri) {
    return (
      <Image
        source={{ uri }}
        style={[{ width: size, height: size, borderRadius: radius.full }, style]}
        contentFit="cover"
      />
    );
  }
  const pal = pickPalette(name);
  return (
    <View
      style={[
        styles.fallback,
        { width: size, height: size, borderRadius: radius.full, backgroundColor: backgroundColor ?? pal.bg },
        style,
      ]}
    >
      <AppText
        variant="body"
        weight="bold"
        color={pal.fg}
        style={{ fontSize: Math.max(12, Math.round(size * 0.36)), lineHeight: Math.max(14, Math.round(size * 0.44)) }}
      >
        {initials(name)}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  fallback: { alignItems: 'center', justifyContent: 'center' },
});

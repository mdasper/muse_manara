import React, { createContext, useContext, useMemo } from 'react';
import { StyleSheet } from 'react-native';
import { lightPalette } from './colors';
import { radius, spacing } from './spacing';
import { shadows } from './shadows';

// The approved preview is a single light theme: ivory + white + plum.
// LIGHT_COLORS is the shared palette plus the extra keys older screens read.
export const LIGHT_COLORS = {
  ...lightPalette,
  bgGradient: ['#FAF9F6', '#FAF9F6'],
};

const GRADIENTS = {
  hero: ['#352F44', '#2A2438'],
  background: ['#FAF9F6', '#FAF9F6'],
};

const ThemeContext = createContext({
  mode: 'light',
  isDark: false,
  colors: LIGHT_COLORS,
  gradients: GRADIENTS,
  shadows,
  radius,
  spacing,
});

export function ThemeProvider({ children }) {
  const value = useMemo(() => ({
    mode: 'light',
    isDark: false,
    colors: LIGHT_COLORS,
    gradients: GRADIENTS,
    shadows,
    radius,
    spacing,
  }), []);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  return useContext(ThemeContext);
}

export function useThemedStyles(createStyles) {
  const { colors, isDark } = useTheme();
  return useMemo(() => StyleSheet.create(createStyles(colors, isDark)), [colors, isDark, createStyles]);
}

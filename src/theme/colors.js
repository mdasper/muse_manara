// Manara Properties — approved preview design system.
// Light premium: ivory background, white cards, plum primary, muted plum-grey
// secondary text, lavender tints, restrained gold accent. Status colours are
// used only where they carry status meaning. No decorative aurora/orbs/glass.
export const plumRamp = { 50: '#F4F2F8', 100: '#E9E6F0', 200: '#DBD8E3', 300: '#B8B1C9', 400: '#8B84A3', 500: '#5C5470', 600: '#453E57', 700: '#352F44', 800: '#2A2438', 900: '#1E1A29' };
export const blueRamp = plumRamp; // legacy import name kept for compatibility
export const slateRamp = { 50: '#FAF9F6', 100: '#F4F2F8', 200: '#E6E2EE', 300: '#CFC9DC', 400: '#8B84A3', 500: '#5C5470', 600: '#453E57', 700: '#352F44', 800: '#2A2438', 900: '#1E1A29' };

export const lightPalette = {
  bg: '#FAF9F6', background: '#FAF9F6', bgSubtle: '#F4F2F8',
  surface: '#FFFFFF', surface2: '#F4F2F8', surfaceMuted: '#F4F2F8', elevated: '#FFFFFF',
  border: '#E6E2EE', borderLight: '#EFECE5', borderStrong: '#CFC9DC',
  text: '#2A2438', textPrimary: '#2A2438',
  text2: '#5C5470', textSecondary: '#5C5470',
  text3: '#8B84A3', textMuted: '#8B84A3', textInverse: '#FFFFFF',
  plum: '#352F44', plumDeep: '#2A2438', muted: '#5C5470', lavender: '#DBD8E3', gold: '#C8A24A',
  primary: '#352F44', primaryPress: '#2A2438', primaryLight: '#5C5470',
  primarySoft: '#E9E6F0', primaryTint: 'rgba(53,47,68,0.08)', onPrimary: '#FFFFFF',
  accent: '#C8A24A', accentTint: 'rgba(200,162,74,0.14)',
  success: '#15803D', successTint: 'rgba(21,128,61,0.12)', successSoft: 'rgba(21,128,61,0.12)',
  danger: '#DC2626', dangerTint: 'rgba(220,38,38,0.10)', dangerSoft: 'rgba(220,38,38,0.10)',
  warning: '#B45309', warningTint: 'rgba(180,83,9,0.12)', warningSoft: 'rgba(180,83,9,0.12)',
  info: '#5C5470', infoTint: 'rgba(92,84,112,0.12)', infoSoft: 'rgba(92,84,112,0.12)',
  amberTint: 'rgba(180,83,9,0.12)', amberText: '#92400E',
  badgeRed: '#DC2626',
  overlay: 'rgba(42,36,56,0.45)', scrim: 'rgba(42,36,56,0.45)',
  glassFill: '#FFFFFF', glassBorder: '#E6E2EE',
  goldRing: 'rgba(200,162,74,0.75)',
  skeletonBase: '#E9E6F0', skeletonHighlight: '#F4F2F8',
  innerHighlight: 'rgba(255,255,255,0.9)',
};

export const darkPalette = {
  bg: '#1E1A29', background: '#1E1A29', bgSubtle: '#241F33',
  surface: '#2A2438', surface2: '#352F44', surfaceMuted: '#352F44', elevated: '#352F44',
  border: 'rgba(219,216,227,0.16)', borderLight: 'rgba(219,216,227,0.08)', borderStrong: 'rgba(219,216,227,0.28)',
  text: '#F4F2F8', textPrimary: '#F4F2F8',
  text2: '#CFC9DC', textSecondary: '#CFC9DC',
  text3: '#8B84A3', textMuted: '#8B84A3', textInverse: '#FFFFFF',
  plum: '#DBD8E3', plumDeep: '#2A2438', muted: '#B8B1C9', lavender: '#DBD8E3', gold: '#E6C068',
  primary: '#DBD8E3', primaryPress: '#CFC9DC', primaryLight: '#B8B1C9',
  primarySoft: 'rgba(219,216,227,0.14)', primaryTint: 'rgba(219,216,227,0.14)', onPrimary: '#2A2438',
  accent: '#E6C068', accentTint: 'rgba(230,192,104,0.16)',
  success: '#22C55E', successTint: 'rgba(34,197,94,0.16)', successSoft: 'rgba(34,197,94,0.16)',
  danger: '#F87171', dangerTint: 'rgba(248,113,113,0.16)', dangerSoft: 'rgba(248,113,113,0.16)',
  warning: '#FBBF24', warningTint: 'rgba(251,191,36,0.16)', warningSoft: 'rgba(251,191,36,0.16)',
  info: '#B8B1C9', infoTint: 'rgba(184,177,201,0.16)', infoSoft: 'rgba(184,177,201,0.16)',
  amberTint: 'rgba(251,191,36,0.16)', amberText: '#FBBF24',
  badgeRed: '#DC2626',
  overlay: 'rgba(30,26,41,0.72)', scrim: 'rgba(30,26,41,0.72)',
  glassFill: '#2A2438', glassBorder: 'rgba(219,216,227,0.16)',
  goldRing: 'rgba(230,192,104,0.75)',
  skeletonBase: '#352F44', skeletonHighlight: '#453E57',
  innerHighlight: 'rgba(255,255,255,0.06)',
};

export const gradients = {
  heroLight: ['#352F44', '#2A2438'],
  heroDark: ['#2A2438', '#1E1A29'],
  hero: ['#352F44', '#2A2438'],
  background: ['#FAF9F6', '#FAF9F6'],
  goldShimmer: ['#C8A24A', '#C8A24A'],
  // Legacy key kept so older imports do not break; flat ivory, no aurora mesh.
  auroraMesh: ['#FAF9F6', '#FAF9F6', '#FAF9F6'],
};

export const colors = lightPalette;

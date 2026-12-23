export const fontFamilies = {
  inter: {
    regular: 'Inter_400Regular',
    medium: 'Inter_500Medium',
    semibold: 'Inter_600SemiBold',
    bold: 'Inter_700Bold',
  },
  display: {
    regular: 'PlusJakartaSans_600SemiBold',
    medium: 'PlusJakartaSans_600SemiBold',
    semibold: 'PlusJakartaSans_700Bold',
    bold: 'PlusJakartaSans_700Bold',
  },
  tamil: {
    regular: 'NotoSansTamil_400Regular',
    medium: 'NotoSansTamil_500Medium',
    semibold: 'NotoSansTamil_600SemiBold',
    bold: 'NotoSansTamil_700Bold',
  },
};

// Clean hierarchy: display / screen title / section heading / body / small / caption.
export const typography = {
  display: { fontSize: 32, lineHeight: 38, fontFamily: fontFamilies.display.bold, letterSpacing: -0.5 },
  title: { fontSize: 24, lineHeight: 30, fontFamily: fontFamilies.display.bold, letterSpacing: -0.3 },
  heading: { fontSize: 17, lineHeight: 24, fontFamily: fontFamilies.display.semibold, letterSpacing: -0.1 },
  body: { fontSize: 15, lineHeight: 22, fontFamily: fontFamilies.inter.regular },
  small: { fontSize: 13, lineHeight: 19, fontFamily: fontFamilies.inter.regular },
  caption: { fontSize: 12, lineHeight: 16, fontFamily: fontFamilies.inter.medium },
  label: { fontSize: 13, lineHeight: 18, fontFamily: fontFamilies.inter.semibold },
};

export const getFontFamily = (language, weight = 'regular', isDisplay = false) => {
  if (language === 'ta') return fontFamilies.tamil[weight] ?? fontFamilies.tamil.regular;
  const set = isDisplay ? fontFamilies.display : fontFamilies.inter;
  return set[weight] ?? set.regular;
};

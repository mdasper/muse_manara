import React from 'react';
import { StyleSheet, View } from 'react-native';
import { ArrowLeft, Languages } from 'lucide-react-native';
import { colors, spacing } from '../../theme';
import { useAppStore } from '../../store/useAppStore';
import { AppText } from './AppText';
import { IconButton } from './IconButton';

// Clean ivory header: white back square, 22px title, muted subtitle,
// soft language pill + optional right slot. Same props as before.
export function ScreenHeader({ title, subtitle, onBack, rightSlot, showLanguageToggle = true, style }) {
  const language = useAppStore((s) => s.language);
  const toggleLanguage = useAppStore((s) => s.toggleLanguage);
  return (
    <View style={[styles.header, style]}>
      <View style={styles.left}>
        {onBack ? (
          <IconButton
            icon={<ArrowLeft size={20} color={colors.textPrimary} />}
            onPress={onBack}
            size={42}
            backgroundColor="#FFFFFF"
            style={styles.backBtn}
            accessibilityLabel="Go back"
          />
        ) : null}
        <View style={{ flex: 1, minWidth: 0 }}>
          <AppText variant="title" style={styles.title} numberOfLines={1}>{title}</AppText>
          {subtitle ? (
            <AppText variant="small" color={colors.textSecondary} numberOfLines={1} style={{ marginTop: 1 }}>
              {subtitle}
            </AppText>
          ) : null}
        </View>
      </View>
      <View style={styles.right}>
        {showLanguageToggle ? (
          <IconButton
            icon={
              <View style={styles.langBadge}>
                <Languages size={14} color={colors.primary} />
                <AppText variant="caption" weight="bold" color={colors.primary}>
                  {language.toUpperCase()}
                </AppText>
              </View>
            }
            onPress={toggleLanguage}
            size={42}
            backgroundColor="#E9E6F0"
            style={styles.langBtn}
            accessibilityLabel="Toggle language"
          />
        ) : null}
        {rightSlot}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.screen,
    paddingTop: spacing.sm,
    paddingBottom: spacing.md,
    backgroundColor: colors.background,
    gap: spacing.sm,
  },
  left: { flexDirection: 'row', alignItems: 'center', flex: 1, minWidth: 0, gap: spacing.sm },
  right: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  title: { fontSize: 22, lineHeight: 28 },
  backBtn: { borderWidth: 1, borderColor: '#E6E2EE' },
  langBtn: { width: 58 },
  langBadge: { flexDirection: 'row', alignItems: 'center', gap: 4 },
});

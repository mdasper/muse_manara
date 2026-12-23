import React, { useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { Search, X } from 'lucide-react-native';
import { colors, getFontFamily, radius, spacing } from '../../theme';
import { useAppStore } from '../../store/useAppStore';

// Plain white search field, plum focus border, clear button when typing.
export function SearchBar({ value, onChangeText, placeholder = 'Search...', style }) {
  const language = useAppStore((s) => s.language);
  const [focused, setFocused] = useState(false);
  return (
    <View style={[styles.box, { borderColor: focused ? colors.primary : colors.border }, style]}>
      <Search size={18} color={focused ? colors.primary : colors.textMuted} />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.textMuted}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        accessibilityLabel={placeholder}
        returnKeyType="search"
        style={[styles.input, { fontFamily: getFontFamily(language, 'regular') }]}
      />
      {value?.length > 0 ? (
        <Pressable
          onPress={() => onChangeText('')}
          hitSlop={8}
          accessibilityLabel="Clear search"
          accessibilityRole="button"
          style={styles.clear}
        >
          <X size={14} color={colors.textSecondary} />
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    minHeight: 50,
    gap: spacing.xs,
  },
  input: { flex: 1, fontSize: 15, color: colors.textPrimary, paddingVertical: 10 },
  clear: {
    width: 24, height: 24, borderRadius: 8,
    backgroundColor: '#F4F2F8',
    alignItems: 'center', justifyContent: 'center',
  },
});

import React, { useEffect } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ChevronRight } from 'lucide-react-native';
import { colors, spacing } from '../../theme';
import { AppText } from './AppText';
import { Card } from './Card';
import { EmptyState } from './EmptyState';
import { ScreenHeader } from './ScreenHeader';
import { StatusChip } from './StatusChip';
import { PressableScale } from '../motion/PressableScale';

// Clean ivory list screen: white radius-20 row cards with an initial square,
// title/subtitle, status pill and chevron. Item shape unchanged:
// {id,title,subtitle,status,statusLabel}; optional item.icon is honoured.
export function SimpleListScreen({ title, subtitle, items = [], loading, onLoad, emptyTitle, emptySubtitle, onItemPress, header }) {
  const router = useRouter();
  useEffect(() => { if (onLoad) onLoad(); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <SafeAreaView style={styles.root} edges={['top']}>
      <ScreenHeader title={title} subtitle={subtitle} onBack={() => router.back()} />
      <FlatList
        data={items}
        keyExtractor={(it, i) => String(it.id ?? i)}
        contentContainerStyle={styles.content}
        ListHeaderComponent={header ?? null}
        ListEmptyComponent={
          <EmptyState
            title={loading ? 'Loading…' : emptyTitle}
            subtitle={loading ? undefined : emptySubtitle}
          />
        }
        renderItem={({ item }) => (
          <PressableScale
            onPress={onItemPress ? () => onItemPress(item) : undefined}
            disabled={!onItemPress}
            accessibilityRole={onItemPress ? 'button' : undefined}
          >
            <Card style={styles.card}>
              <View style={styles.row}>
                <View style={styles.iconBox}>
                  {item.icon ?? (
                    <AppText variant="body" weight="bold" color={colors.primary}>
                      {String(item.title ?? 'M').trim().charAt(0).toUpperCase()}
                    </AppText>
                  )}
                </View>
                <View style={styles.center}>
                  <AppText variant="body" weight="semibold" numberOfLines={1}>{item.title}</AppText>
                  {item.subtitle ? (
                    <AppText variant="small" color={colors.textSecondary} numberOfLines={2} style={{ marginTop: 2 }}>
                      {item.subtitle}
                    </AppText>
                  ) : null}
                </View>
                {item.status ? (
                  <StatusChip status={item.status} label={item.statusLabel ?? item.status} />
                ) : null}
                {onItemPress ? <ChevronRight size={18} color={colors.textMuted} /> : null}
              </View>
            </Card>
          </PressableScale>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  content: { paddingHorizontal: spacing.screen, paddingBottom: spacing.xl, gap: spacing.sm },
  card: { paddingVertical: 14, paddingHorizontal: spacing.md },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  iconBox: {
    width: 44, height: 44, borderRadius: 14,
    backgroundColor: '#E9E6F0',
    alignItems: 'center', justifyContent: 'center',
  },
  center: { flex: 1, minWidth: 0 },
});

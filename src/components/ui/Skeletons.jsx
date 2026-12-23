import React from 'react';
import { StyleSheet, View } from 'react-native';
import { spacing } from '../../theme';
import { Shimmer } from '../motion/Shimmer';
import { Card } from './Card';

export function StatSkeleton() {
  return (
    <Card>
      <View style={styles.statTop}>
        <Shimmer width={38} height={38} borderRadius={12} />
        <Shimmer width="50%" height={12} />
      </View>
      <Shimmer width="70%" height={26} style={{ marginTop: 14 }} />
      <Shimmer width="45%" height={10} style={{ marginTop: 8 }} />
    </Card>
  );
}

export function CardSkeleton() {
  return (
    <Card>
      <Shimmer width="60%" height={18} />
      <Shimmer width="85%" height={14} style={{ marginTop: 8 }} />
      <View style={styles.row}>
        <Shimmer width="30%" height={14} />
        <Shimmer width="30%" height={14} />
      </View>
    </Card>
  );
}

export function ListRowSkeleton() {
  return (
    <View style={styles.listRow}>
      <Shimmer width={44} height={44} borderRadius={13} />
      <View style={{ flex: 1, gap: 6 }}>
        <Shimmer width="60%" height={14} />
        <Shimmer width="40%" height={12} />
      </View>
      <Shimmer width={64} height={22} borderRadius={11} />
    </View>
  );
}

const styles = StyleSheet.create({
  statTop: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginTop: spacing.md },
  listRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
  },
});

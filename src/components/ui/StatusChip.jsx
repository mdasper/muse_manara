import React from 'react';
import { StyleSheet, View } from 'react-native';
import { colors, spacing } from '../../theme';
import { AppText } from './AppText';

// Status pill: soft tint + dot + semibold label. Unknown statuses fall back
// to a neutral plum pill instead of crashing the screen.
const STATUS_MAP = {
  paid: { bg: colors.successTint, text: colors.success, label: 'Paid' },
  occupied: { bg: colors.successTint, text: colors.success, label: 'Occupied' },
  approved: { bg: colors.successTint, text: colors.success, label: 'Approved' },
  active: { bg: colors.successTint, text: colors.success, label: 'Active' },
  done: { bg: colors.successTint, text: colors.success, label: 'Done' },
  resolved: { bg: colors.successTint, text: colors.success, label: 'Resolved' },
  completed: { bg: colors.successTint, text: colors.success, label: 'Completed' },
  available: { bg: colors.successTint, text: colors.success, label: 'Available' },
  pending: { bg: colors.warningTint, text: colors.warning, label: 'Pending' },
  expiring: { bg: colors.warningTint, text: colors.warning, label: 'Expiring' },
  due: { bg: colors.warningTint, text: colors.warning, label: 'Due' },
  partial: { bg: colors.warningTint, text: colors.warning, label: 'Partial' },
  'on-hold': { bg: colors.warningTint, text: colors.warning, label: 'On Hold' },
  hold: { bg: colors.warningTint, text: colors.warning, label: 'On Hold' },
  'in-progress': { bg: colors.infoTint, text: colors.info, label: 'In Progress' },
  'in_progress': { bg: colors.infoTint, text: colors.info, label: 'In Progress' },
  assigned: { bg: colors.infoTint, text: colors.info, label: 'Assigned' },
  submitted: { bg: colors.infoTint, text: colors.info, label: 'Submitted' },
  'under-review': { bg: colors.infoTint, text: colors.info, label: 'Under Review' },
  open: { bg: colors.primaryTint, text: colors.primary, label: 'Open' },
  closed: { bg: colors.primaryTint, text: colors.textSecondary, label: 'Closed' },
  overdue: { bg: colors.dangerTint, text: colors.danger, label: 'Overdue' },
  unpaid: { bg: colors.dangerTint, text: colors.danger, label: 'Unpaid' },
  vacant: { bg: colors.dangerTint, text: colors.danger, label: 'Vacant' },
  rejected: { bg: colors.dangerTint, text: colors.danger, label: 'Rejected' },
  expired: { bg: colors.dangerTint, text: colors.danger, label: 'Expired' },
};

function titleCase(value) {
  return String(value ?? '')
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

export function StatusChip({ status, label, style }) {
  const key = String(status ?? '').toLowerCase();
  const cfg = STATUS_MAP[key] ?? { bg: colors.primaryTint, text: colors.primary, label: titleCase(status) || 'Status' };
  return (
    <View style={[styles.chip, { backgroundColor: cfg.bg }, style]}>
      <View style={[styles.dot, { backgroundColor: cfg.text }]} />
      <AppText variant="caption" weight="semibold" color={cfg.text} numberOfLines={1}>
        {label ?? cfg.label}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.xs + 2,
    paddingVertical: 4,
    borderRadius: 9999,
    gap: 6,
  },
  dot: { width: 6, height: 6, borderRadius: 3 },
});

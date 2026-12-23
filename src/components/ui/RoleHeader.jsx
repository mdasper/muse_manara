import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Bell, Languages, ShieldAlert } from 'lucide-react-native';
import { useTranslation } from 'react-i18next';
import { radius, spacing } from '../../theme';
import { useAppStore } from '../../store/useAppStore';
import { usePendingApprovalsCount, formatBadgeCount } from '../../store/useApprovalStore';
import { useTheme } from '../../hooks/useTheme';
import { PressableScale } from '../motion/PressableScale';
import { AppText } from './AppText';
import { Avatar } from './Avatar';
import { IconButton } from './IconButton';

// Clean home header on ivory: avatar (opens drawer) + greeting/name left,
// language pill + notification square right. No pulsing/floating elements.
// Same props and navigation behaviour as before.
export function RoleHeader({ notificationCount = 2, onNotificationPress, minimal = false }) {
  const { t } = useTranslation();
  const router = useRouter();
  const user = useAppStore((s) => s.user);
  const language = useAppStore((s) => s.language);
  const toggleLanguage = useAppStore((s) => s.toggleLanguage);
  const setDrawerOpen = useAppStore((s) => s.setDrawerOpen);
  const drawerOpen = useAppStore((s) => s.drawerOpen);
  const pendingApprovals = usePendingApprovalsCount();
  const { colors } = useTheme();

  return (
    <View style={styles.container}>
      <PressableScale onPress={() => setDrawerOpen(true)} style={styles.left} accessibilityLabel="Open menu">
        <View style={{ opacity: drawerOpen ? 0 : 1 }}>
          <Avatar name={user?.name ?? 'User'} size={44} />
        </View>
        {!minimal ? (
          <View style={{ flex: 1, minWidth: 0 }}>
            <AppText variant="small" color={colors.textSecondary} numberOfLines={1}>
              {t('common.greeting')}
            </AppText>
            <AppText variant="heading" color={colors.text} numberOfLines={1}>
              {user?.name ?? 'Manara Properties'}
            </AppText>
          </View>
        ) : null}
      </PressableScale>

      {minimal ? (
        <View pointerEvents="none" style={styles.centerBrand}>
          <AppText variant="heading" weight="bold" color="#2A2438" style={{ letterSpacing: 2.5 }}>
            Manara Properties
          </AppText>
        </View>
      ) : (
        <View style={styles.right}>
          {user?.role === 'admin' ? (
            <View style={{ position: 'relative' }}>
              <IconButton
                icon={<ShieldAlert size={18} color={colors.warning} />}
                onPress={() => router.push('/(admin)/approvals')}
                size={42}
                backgroundColor={colors.warningTint}
                accessibilityLabel="Pending Approvals"
              />
              {pendingApprovals > 0 ? (
                <View style={styles.badge}>
                  <AppText variant="caption" color="#FFFFFF" style={styles.badgeText}>
                    {formatBadgeCount(pendingApprovals)}
                  </AppText>
                </View>
              ) : null}
            </View>
          ) : null}

          <IconButton
            icon={
              <View style={styles.langPill}>
                <Languages size={14} color={colors.primary} />
                <AppText variant="caption" weight="bold" color={colors.primary}>
                  {language.toUpperCase()}
                </AppText>
              </View>
            }
            onPress={toggleLanguage}
            size={42}
            backgroundColor="#E9E6F0"
            style={{ width: 58 }}
            accessibilityLabel="Toggle language"
          />

          <View style={{ position: 'relative' }}>
            <IconButton
              icon={<Bell size={20} color={colors.textPrimary} />}
              onPress={onNotificationPress ?? (() => {
                if (user?.role === 'manager') router.push('/(manager)/notifications-profile');
                else if (user?.role === 'tenant') router.push('/(tenant)/notifications');
                else router.push('/(admin)/approvals');
              })}
              size={42}
              backgroundColor="#FFFFFF"
              style={styles.bellBtn}
              accessibilityLabel="Notifications"
            />
            {notificationCount > 0 ? (
              <View style={styles.badge}>
                <AppText variant="caption" color="#FFFFFF" style={styles.badgeText}>
                  {notificationCount}
                </AppText>
              </View>
            ) : null}
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    // No horizontal padding: dashboards already pad their scroll content.
    paddingTop: spacing.xs,
    paddingBottom: spacing.md,
    gap: spacing.sm,
  },
  left: { flexDirection: 'row', alignItems: 'center', flex: 1, minWidth: 0, gap: spacing.sm },
  right: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  centerBrand: { position: 'absolute', left: 0, right: 0, alignItems: 'center' },
  langPill: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  bellBtn: { borderWidth: 1, borderColor: '#E6E2EE' },
  badge: {
    position: 'absolute',
    top: -3,
    right: -3,
    minWidth: 16,
    height: 16,
    borderRadius: radius.full,
    backgroundColor: '#DC2626',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  badgeText: { fontSize: 10, lineHeight: 12, fontWeight: '700' },
});

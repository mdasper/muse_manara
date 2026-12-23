import React, { useEffect, useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, { FadeIn, FadeOut, runOnJS, SlideInLeft, SlideOutLeft, useAnimatedStyle, useSharedValue, withSpring, withTiming } from 'react-native-reanimated';
import { BarChart3, Bell, Building2, CheckCircle2, ClipboardCheck, CreditCard, FileText, HelpCircle, Home, Languages, LayoutDashboard, LogOut, Megaphone, Phone, Receipt, Settings, Siren, User, Users, Wallet, Wrench } from 'lucide-react-native';
import { brand } from '../../config/brand';
import { useAppStore } from '../../store/useAppStore';
import { usePendingApprovalsCount, formatBadgeCount } from '../../store/useApprovalStore';
import { durations, spacing } from '../../theme';
import { AppText } from './AppText';
import { Avatar } from './Avatar';
import { Dialog } from './Dialog';
import { ListItem } from './ListItem';
import { StatusChip } from './StatusChip';
import { Toggle } from './Toggle';
import { PressableScale } from '../motion/PressableScale';

// Light drawer: ivory profile header, grouped menu with icon-in-tinted-square
// rows, Tamil/English toggle, quiet sign-out. Routes/logic unchanged.
const TINTS = {
  plum: { bg: '#E9E6F0', fg: '#352F44' },
  amber: { bg: 'rgba(180,83,9,0.12)', fg: '#B45309' },
  green: { bg: 'rgba(21,128,61,0.12)', fg: '#15803D' },
  grey: { bg: '#F4F2F8', fg: '#5C5470' },
};

function MenuIcon({ Icon, tint = 'plum' }) {
  const { bg, fg } = TINTS[tint] ?? TINTS.plum;
  return (
    <View style={[styles.iconChip, { backgroundColor: bg }]}>
      <Icon size={18} color={fg} />
    </View>
  );
}

function GroupLabel({ children }) {
  return (
    <AppText variant="caption" weight="bold" color="#8B84A3" style={styles.groupLabel}>
      {String(children).toUpperCase()}
    </AppText>
  );
}

export function AppDrawer({ visible, onClose, inline = false }) {
  const { t } = useTranslation();
  const router = useRouter();
  const { user, language, toggleLanguage, logout } = useAppStore();
  const pendingCount = usePendingApprovalsCount();
  const [logoutOpen, setLogoutOpen] = useState(false);
  const dragX = useSharedValue(0);
  const dragStyle = useAnimatedStyle(() => ({ transform: [{ translateX: dragX.value }] }));
  const panGesture = Gesture.Pan()
    .activeOffsetX([-12, 12])
    .onUpdate((e) => { if (e.translationX < 0) dragX.set(e.translationX); })
    .onEnd((e) => {
      if (e.translationX < -60 || e.velocityX < -400) {
        dragX.set(withTiming(-360, { duration: 180 }));
        runOnJS(onClose)();
      } else {
        dragX.set(withSpring(0, { damping: 18, stiffness: 200 }));
      }
    });
  useEffect(() => { if (visible) dragX.set(0); }, [visible, dragX]);
  const go = (path) => { onClose(); router.push(path); };
  const role = user?.role ?? 'admin';

  const item = (Icon, tint, title, path, right) => (
    <ListItem
      key={path + title}
      style={styles.item}
      left={<MenuIcon Icon={Icon} tint={tint} />}
      title={title}
      right={right}
      onPress={() => go(path)}
    />
  );

  const content = (
    <>
      <View style={styles.root}>
        {!inline ? (
          <Animated.View
            entering={FadeIn.duration(durations.micro)}
            exiting={FadeOut.duration(durations.micro)}
            style={StyleSheet.absoluteFill}
          >
            <Pressable
              style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(42,36,56,0.45)' }]}
              onPress={onClose}
            />
          </Animated.View>
        ) : null}

        <GestureDetector gesture={panGesture}>
          <Animated.View
            entering={inline ? undefined : SlideInLeft.duration(durations.standard)}
            exiting={inline ? undefined : SlideOutLeft.duration(durations.micro)}
            style={[styles.drawer, !inline && dragStyle]}
          >
            <SafeAreaView style={{ flex: 1 }}>
              <View style={styles.header}>
                <Avatar name={user?.name ?? 'User'} size={52} />
                <View style={{ flex: 1, minWidth: 0 }}>
                  <AppText variant="heading" color="#2A2438" numberOfLines={1}>
                    {user?.name ?? 'User'}
                  </AppText>
                  {user?.email ? (
                    <AppText variant="small" color="#5C5470" numberOfLines={1}>
                      {user.email}
                    </AppText>
                  ) : null}
                  <View style={{ marginTop: 6 }}>
                    <StatusChip status="active" label={role.toUpperCase()} />
                  </View>
                </View>
              </View>

              <ScrollView style={{ flex: 1 }} contentContainerStyle={styles.scroll}>
                <GroupLabel>{t('nav.menu', { defaultValue: 'Menu' })}</GroupLabel>
                {role === 'admin' && (
                  <>
                    {item(LayoutDashboard, 'plum', t('nav.dashboard', { defaultValue: 'Dashboard' }), '/(admin)')}
                    {item(Building2, 'plum', t('nav.properties'), '/(admin)/properties')}
                    {item(Users, 'plum', t('nav.tenants'), '/(admin)/tenants')}
                    {item(User, 'grey', t('nav.managers'), '/(admin)/managers')}
                    {item(CreditCard, 'plum', t('nav.payments'), '/(admin)/payments')}
                    {item(FileText, 'plum', t('nav.agreements'), '/(admin)/agreements')}
                    {item(CheckCircle2, 'amber', t('admin.approvals'), '/(admin)/approvals',
                      pendingCount > 0 ? <StatusChip status="pending" label={formatBadgeCount(pendingCount)} /> : undefined)}
                    {item(Wrench, 'amber', t('nav.maintenance'), '/(admin)/maintenance')}
                    {item(BarChart3, 'green', t('nav.reportsAudit'), '/(admin)/reports-audit')}
                  </>
                )}
                {role === 'manager' && (
                  <>
                    {item(LayoutDashboard, 'plum', t('nav.dashboard', { defaultValue: 'Dashboard' }), '/(manager)')}
                    {item(Building2, 'green', t('nav.properties'), '/(manager)/properties')}
                    {item(Users, 'plum', t('nav.tenants'), '/(manager)/tenants')}
                    {item(CreditCard, 'amber', t('nav.payments'), '/(manager)/payments')}
                    {item(Wallet, 'amber', t('nav.dues'), '/(manager)/dues')}
                    {item(Wrench, 'amber', t('nav.maintenance'), '/(manager)/maintenance')}
                    {item(FileText, 'plum', t('nav.agreements'), '/(manager)/agreements')}
                    {item(ClipboardCheck, 'plum', t('nav.myRequests'), '/(manager)/requests')}
                    {item(Bell, 'grey', t('nav.notifications'), '/(manager)/notifications')}
                    {item(Bell, 'grey', t('nav.notificationsProfile'), '/(manager)/notifications-profile')}
                    {item(User, 'grey', t('nav.profile'), '/(manager)/profile')}
                    {item(HelpCircle, 'grey', t('nav.help'), '/(manager)/help')}
                  </>
                )}
                {role === 'tenant' && (
                  <>
                    {item(Home, 'plum', t('nav.home'), '/(tenant)')}
                    {item(Building2, 'green', t('nav.myProperty', { defaultValue: 'My Property' }), '/(tenant)/my-property')}
                    {item(FileText, 'amber', t('nav.myAgreement'), '/(tenant)/my-agreement')}
                    {item(CreditCard, 'plum', t('nav.payRent', { defaultValue: 'Pay Rent' }), '/(tenant)/pay-rent')}
                    {item(CreditCard, 'plum', t('nav.paymentHistory'), '/(tenant)/payment-history')}
                    {item(Receipt, 'grey', t('nav.receipts'), '/(tenant)/receipts')}
                    {item(Wrench, 'amber', t('nav.maintenance'), '/(tenant)/maintenance')}
                    {item(Bell, 'grey', t('nav.notifications'), '/(tenant)/notifications')}
                    {item(Megaphone, 'grey', t('nav.notices'), '/(tenant)/notices')}
                    {item(FileText, 'grey', t('nav.documents'), '/(tenant)/documents')}
                    {item(Phone, 'grey', t('nav.contact', { defaultValue: 'Contact' }), '/(tenant)/contact')}
                    {item(Siren, 'amber', t('nav.emergency'), '/(tenant)/emergency-contacts')}
                    {item(User, 'grey', t('nav.profile'), '/(tenant)/profile')}
                    {item(Languages, 'grey', t('nav.language'), '/(tenant)/language')}
                    {item(HelpCircle, 'grey', t('nav.help'), '/(tenant)/help')}
                  </>
                )}

                <GroupLabel>{t('nav.account', { defaultValue: 'Account' })}</GroupLabel>
                {role === 'admin' && item(Settings, 'grey', t('nav.settings'), '/(admin)/settings')}
                {role === 'manager' && item(Settings, 'grey', t('nav.settings'), '/(manager)/settings')}
                {role === 'tenant' && item(Settings, 'grey', t('nav.settings'), '/(tenant)/settings')}

                <View style={styles.langRow}>
                  <View style={{ flex: 1 }}>
                    <AppText variant="body" weight="semibold" color="#2A2438">
                      {t('nav.language')}
                    </AppText>
                    <AppText variant="small" color="#5C5470">தமிழ் · EN</AppText>
                  </View>
                  <Toggle value={language === 'ta'} onValueChange={toggleLanguage} />
                </View>
              </ScrollView>

              <View style={styles.footer}>
                <PressableScale
                  onPress={() => setLogoutOpen(true)}
                  accessibilityRole="button"
                  style={styles.signOut}
                >
                  <LogOut size={17} color="#DC2626" />
                  <AppText variant="body" weight="semibold" color="#DC2626">
                    {t('auth.signOut')}
                  </AppText>
                </PressableScale>
                <AppText variant="caption" color="#8B84A3" style={styles.version}>
                  {brand.orgName} · v{brand.version}
                </AppText>
              </View>
            </SafeAreaView>
          </Animated.View>
        </GestureDetector>
      </View>

      <Dialog
        visible={logoutOpen}
        title={t('common.logoutTitle')}
        message={t('common.logoutConfirm')}
        destructive
        confirmLabel={t('auth.signOut')}
        cancelLabel={t('common.cancel')}
        onCancel={() => setLogoutOpen(false)}
        onConfirm={() => {
          setLogoutOpen(false);
          onClose();
          logout();
          router.replace('/(auth)/login');
        }}
      />
    </>
  );

  if (inline) return <>{content}</>;
  return (
    <Modal visible={visible} transparent animationType="none" onRequestClose={onClose}>
      {content}
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, flexDirection: 'row' },
  drawer: {
    width: 300,
    maxWidth: '86%',
    height: '100%',
    backgroundColor: '#FFFFFF',
    shadowColor: '#2A2438',
    shadowOpacity: 0.14,
    shadowRadius: 20,
    shadowOffset: { width: 6, height: 0 },
    elevation: 10,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: '#FAF9F6',
    borderBottomWidth: 1,
    borderBottomColor: '#EFECE5',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  scroll: { paddingVertical: spacing.sm, paddingHorizontal: spacing.xs },
  groupLabel: {
    letterSpacing: 1.2,
    paddingHorizontal: spacing.md,
    marginTop: spacing.md,
    marginBottom: 4,
  },
  item: { backgroundColor: 'transparent', borderRadius: 14, minHeight: 56 },
  iconChip: {
    width: 38, height: 38, borderRadius: 12,
    alignItems: 'center', justifyContent: 'center',
  },
  langRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  footer: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    paddingBottom: spacing.md,
    borderTopWidth: 1,
    borderTopColor: '#EFECE5',
  },
  signOut: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    minHeight: 50,
    borderRadius: 14,
    backgroundColor: 'rgba(220,38,38,0.08)',
  },
  version: { textAlign: 'center', marginTop: spacing.sm },
});

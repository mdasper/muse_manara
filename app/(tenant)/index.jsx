import React, { useEffect, useState } from 'react';
import { ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { FileText, MessageCircle, Wallet, Wrench } from 'lucide-react-native';
import { useAppStore } from '../../src/store/useAppStore';
import { useTenantStore } from '../../src/store/useTenantStore';
import { usePaymentStore } from '../../src/store/usePaymentStore';
import { useOperationsStore } from '../../src/store/useOperationsStore';
import { Dialog } from '../../src/components/ui';
import { BottomNav, DrawerOverlay, Hero, HomeHeader, P, PreviewRows, QuickGrid, useL } from './_ui';

// Tenant Home + Drawer Menu (preview). PREVIEW SAMPLE DATA — temporary:
// display values are the preview's; store fetches/logic remain underneath.
export default function TenantHomeScreen() {
  const router = useRouter();
  const { L } = useL();
  const logout = useAppStore((s) => s.logout);
  const { tenants, fetchTenants } = useTenantStore();
  const { payments, fetchPayments } = usePaymentStore();
  const { maintenance, fetchOperations } = useOperationsStore();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [logoutOpen, setLogoutOpen] = useState(false);
  useEffect(() => {
    if (tenants.length === 0) void fetchTenants();
    if (payments.length === 0) void fetchPayments();
    if (maintenance.length === 0) void fetchOperations();
  }, [fetchOperations, fetchPayments, fetchTenants, maintenance.length, payments.length, tenants.length]);
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: P.bg }} edges={['top', 'bottom']}>
      <HomeHeader onMenu={() => setDrawerOpen(true)} />
      <ScrollView contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 18, paddingBottom: 32, gap: 18 }} showsVerticalScrollIndicator={false}>
        <Hero label={L('Rent due · December', 'வாடகை நிலுவை · டிசம்பர்')} value="₹14,000"
          sub={L('Due date 10 Dec · MH-101', 'கடைசி தேதி 10 டிச · MH-101')} bar={72} />
        <QuickGrid items={[
          { Icon: Wallet, label: L('Pay rent', 'வாடகை'), onPress: () => router.push('/(tenant)/pay-rent') },
          { Icon: FileText, label: L('Receipts', 'ரசீதுகள்'), onPress: () => router.push('/(tenant)/receipts') },
          { Icon: Wrench, label: L('Repair', 'பழுது'), onPress: () => router.push('/(tenant)/maintenance-new') },
          { Icon: MessageCircle, label: L('Manager', 'மேலாளர்'), onPress: () => router.push('/(tenant)/contact') },
        ]} />
        <PreviewRows title={L('Recent', 'சமீபத்தியவை')} rows={[
          [L('November rent', 'நவம்பர் வாடகை'), L('Paid 04 Nov · UPI', '04 நவ செலுத்தப்பட்டது'), '₹14,000', 'Paid', () => router.push('/(tenant)/receipt/preview')],
          [L('Water tank cleaning', 'தண்ணீர் தொட்டி சுத்தம்'), L('Sunday 9 AM', 'ஞாயிறு காலை 9'), '', 'New', () => router.push('/(tenant)/notices')],
        ]} />
      </ScrollView>
      <BottomNav active={0} />
      <DrawerOverlay open={drawerOpen} onClose={() => setDrawerOpen(false)}
        onLogout={() => { setDrawerOpen(false); setLogoutOpen(true); }} />
      <Dialog visible={logoutOpen} title={L('Log out', 'வெளியேறு')} destructive
        confirmLabel={L('Log out', 'வெளியேறு')} cancelLabel={L('Cancel', 'ரத்து')}
        onCancel={() => setLogoutOpen(false)}
        onConfirm={() => { setLogoutOpen(false); logout(); router.replace('/(auth)/login'); }} />
    </SafeAreaView>
  );
}

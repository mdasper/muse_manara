// Preview screen 23 (Admin): Notifications — Rent received Arjun ₹14,000 ·
// 2h ago Paid, Agreement expiring MH-101 Expiring, Urgent repair MH-202,
// New approval request Ramesh Pending. PREVIEW SAMPLE DATA — temporary.
import React from 'react';
import { useRouter } from 'expo-router';
import { AdminScreen, L, Rows, useTa } from './_preview';

export default function NotificationsScreen() {
  const router = useRouter();
  const ta = useTa();
  return (
    <AdminScreen ta={ta} title={L(ta, 'Notifications', 'அறிவிப்புகள்')} nav={0}>
      <Rows ta={ta} rows={[
        [L(ta, 'Rent received', 'வாடகை பெறப்பட்டது'), `Arjun Kumar · ₹14,000 · ${L(ta, '2h ago', '2 மணி முன்')}`, '', 'Paid', () => router.push('/(admin)/payments')],
        [L(ta, 'Agreement expiring', 'ஒப்பந்தம் முடிகிறது'), `MH-101 · ${L(ta, '31 Dec 2026', '31 டிச 2026')}`, '', 'Expiring', () => router.push('/(admin)/agreements')],
        [L(ta, 'Urgent repair', 'அவசரப் பழுது'), `MH-202 · ${L(ta, 'Water leakage', 'தண்ணீர் கசிவு')}`, '', 'Urgent', () => router.push('/(admin)/maintenance')],
        [L(ta, 'New approval request', 'புதிய அங்கீகாரக் கோரிக்கை'), `Ramesh · ${L(ta, 'Add tenant MH-103', 'MH-103 சேர்')}`, '', 'Pending', () => router.push('/(admin)/approvals')],
      ]} />
    </AdminScreen>
  );
}

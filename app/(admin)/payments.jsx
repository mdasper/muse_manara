// Preview screen 16 (Admin): Rent Collection — December 2026 ₹4,86,000,
// ₹54,000 pending · 4 tenants, 90% ring, All/Paid/Pending/Overdue,
// Arjun Paid, Divya Pending, Mohammed Rizwan Overdue, Priya Paid.
// PREVIEW SAMPLE DATA — temporary, replace with real backend data later.
import React from 'react';
import { useRouter } from 'expo-router';
import { AdminScreen, Hero, L, PlusBtn, Rows, Seg, st, useTa } from './_preview';

export default function PaymentsScreen() {
  const router = useRouter();
  const ta = useTa();
  const open = () => router.push('/(admin)/receipt/sample');
  return (
    <AdminScreen ta={ta} title={L(ta, 'Rent Collection', 'வாடகை வசூல்')} nav={2}
      headerRight={<PlusBtn label="Record payment" onPress={() => router.push('/(admin)/payment-form')} />}>
      <Hero label={L(ta, 'December 2026', 'டிசம்பர் 2026')} value="₹4,86,000"
        sub={L(ta, '₹54,000 pending · 4 tenants', '₹54,000 நிலுவை · 4 பேர்')} ring={90} />
      <Seg data={[L(ta, 'All', 'அனைத்தும்'), st(ta, 'Paid'), st(ta, 'Pending'), st(ta, 'Overdue')]} />
      <Rows ta={ta} rows={[
        ['Arjun Kumar', `MH-101 · ${L(ta, 'Paid 05 Dec', '05 டிச செலுத்தினார்')}`, '₹14,000', 'Paid', open],
        ['Divya Nair', `MH-302 · ${L(ta, 'Due 10 Dec', '10 டிச கடைசி')}`, '₹18,500', 'Pending', open],
        ['Mohammed Rizwan', `GG-204 · ${L(ta, '14 days late', '14 நாட்கள் தாமதம்')}`, '₹22,000', 'Overdue', open],
        ['Priya Sharma', `MC-205 · ${L(ta, 'Paid 03 Dec', '03 டிச செலுத்தினார்')}`, '₹16,500', 'Paid', open],
      ]} />
    </AdminScreen>
  );
}

// PREVIEW SAMPLE DATA — temporary. Collect Rent (preview screen 13).
import React from 'react';
import { useRouter } from 'expo-router';
import { BottomNavPreview, Hero, Screen, SecRows, Seg, st, useLang } from './_preview';

export default function ManagerCollectRent() {
  const router = useRouter();
  const { L, ta } = useLang();
  const go = () => router.push('/(manager)/payment-form');
  return (
    <Screen title={L('Collect Rent', 'வாடகை வசூலி')} bottom={<BottomNavPreview active={1} />}>
      <Hero
        label={L('Manara Homes · December', 'மனாரா ஹோம்ஸ் · டிசம்பர்')}
        value="₹2,08,000"
        sub={L('₹26,000 pending · 3 tenants', '₹26,000 நிலுவை · 3 பேர்')}
        ring={89}
      />
      <Seg data={[L('All', 'அனைத்தும்'), st(ta, 'Paid'), st(ta, 'Pending'), st(ta, 'Overdue')]} active={0} />
      <SecRows rows={[
        ['Arjun Kumar', `MH-101 · ${L('Paid 05 Dec', '05 டிச செலுத்தினார்')}`, '₹14,000', 'Paid', () => router.push('/(manager)/receipt')],
        ['Divya Nair', `MH-302 · ${L('Due today', 'இன்று கடைசி')}`, '₹18,500', 'Pending', go],
        ['Lakshmi Venkat', `MH-202 · ${L('Balance · 5 days late', 'மீதம் · 5 நாட்கள் தாமதம்')}`, '₹7,500', 'Overdue', go],
        ['Anitha Raj', `MH-401 · ${L('Paid 03 Dec', '03 டிச செலுத்தினார்')}`, '₹17,000', 'Paid', () => router.push('/(manager)/receipt')],
      ]} />
    </Screen>
  );
}

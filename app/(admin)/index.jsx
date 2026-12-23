// Preview screens 6-7 (Admin): Dashboard + Drawer Menu (hamburger).
// PREVIEW SAMPLE DATA — temporary, replace with real backend data later:
// December collection ₹4,86,000 of ₹5,40,000 expected, 90% ring,
// 34/40 Occupied, 6 Vacant, ₹54,000 Pending, Needs attention rows.
import React, { useState } from 'react';
import { useRouter } from 'expo-router';
import { AdminScreen, Hero, L, Quick, SearchBar, SecRows, Stats, useTa } from './_preview';

export default function AdminDashboard() {
  const router = useRouter();
  const ta = useTa();
  const [q, setQ] = useState('');
  return (
    <AdminScreen ta={ta} dashboard nav={0}>
      <SearchBar placeholder={L(ta, 'Search', 'தேடு')} value={q} onChangeText={setQ} />
      <Hero label={L(ta, 'December collection', 'டிசம்பர் வசூல்')} value="₹4,86,000"
        sub={L(ta, 'of ₹5,40,000 expected', '₹5,40,000 எதிர்பார்ப்பில்')} ring={90} />
      <Stats data={[
        ['34/40', L(ta, 'Occupied', 'நிரம்பியது')],
        ['6', L(ta, 'Vacant', 'காலி')],
        ['₹54,000', L(ta, 'Pending', 'நிலுவை')],
      ]} />
      <Quick data={[
        ['wallet', L(ta, 'Collect', 'வசூலி'), () => router.push('/(admin)/payment-form')],
        ['users', L(ta, 'Tenants', 'குடியிருப்பாளர்கள்'), () => router.push('/(admin)/tenants')],
        ['wrench', L(ta, 'Repairs', 'பழுதுகள்'), () => router.push('/(admin)/maintenance')],
        ['chart', L(ta, 'Reports', 'அறிக்கைகள்'), () => router.push('/(admin)/reports-audit')],
      ]} />
      <SecRows ta={ta} title={L(ta, 'Needs attention', 'கவனம் தேவை')}
        onAction={() => router.push('/(admin)/payments')}
        rows={[
          ['Mohammed Rizwan', 'Grandeur Gold · GG-204', '₹22,000', 'Overdue', () => router.push('/(admin)/tenant/sample')],
          ['Divya Nair', 'Manara Homes · MH-302', '₹18,500', 'Pending', () => router.push('/(admin)/tenant/sample')],
        ]} />
    </AdminScreen>
  );
}

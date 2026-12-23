// Preview screen 11 (Admin): Tenants — search, All/Manara Homes/Manara
// Center/Grandeur Gold chips, Arjun ₹14,000 Paid, Priya ₹16,500 Paid,
// Mohammed Rizwan ₹22,000 Overdue, Divya ₹18,500 Pending, Karthik ₹12,000 Paid.
// PREVIEW SAMPLE DATA — temporary, replace with real backend data later.
import React, { useState } from 'react';
import { useRouter } from 'expo-router';
import { AdminScreen, Chips, L, PlusBtn, Rows, SearchBar, useTa } from './_preview';

export default function TenantsScreen() {
  const router = useRouter();
  const ta = useTa();
  const [q, setQ] = useState('');
  const open = () => router.push('/(admin)/tenant/sample');
  return (
    <AdminScreen ta={ta} title={L(ta, 'Tenants', 'குடியிருப்பாளர்கள்')} nav={3}
      headerRight={<PlusBtn label="Add tenant" onPress={() => router.push('/(admin)/tenant-form')} />}>
      <SearchBar placeholder={L(ta, 'Search tenant or unit…', 'குடியிருப்பாளர் அல்லது அலகு தேடு…')} value={q} onChangeText={setQ} />
      <Chips data={[L(ta, 'All', 'அனைத்தும்'), 'Manara Homes', 'Manara Center', 'Grandeur Gold']} />
      <Rows ta={ta} rows={[
        ['Arjun Kumar', 'MH-101 · Manara Homes', '₹14,000', 'Paid', open],
        ['Priya Sharma', 'MC-205 · Manara Center', '₹16,500', 'Paid', open],
        ['Mohammed Rizwan', 'GG-204 · Grandeur Gold', '₹22,000', 'Overdue', open],
        ['Divya Nair', 'MH-302 · Manara Homes', '₹18,500', 'Pending', open],
        ['Karthik Raja', 'MC-110 · Manara Center', '₹12,000', 'Paid', open],
      ]} />
    </AdminScreen>
  );
}

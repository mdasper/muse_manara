// Preview screen 14 (Admin): Managers — search, Ramesh Babu 92% Active,
// Farhan Ali 88% Active, Vijay Anand 95% Active, Manager access note.
// PREVIEW SAMPLE DATA — temporary, replace with real backend data later.
import React, { useState } from 'react';
import { useRouter } from 'expo-router';
import { AdminScreen, L, Note, PlusBtn, Rows, SearchBar, useTa } from './_preview';

export default function ManagersScreen() {
  const router = useRouter();
  const ta = useTa();
  const [q, setQ] = useState('');
  const open = () => router.push('/(admin)/manager-form');
  const units = L(ta, 'units', 'அலகுகள்');
  return (
    <AdminScreen ta={ta} title={L(ta, 'Managers', 'மேலாளர்கள்')} nav={3}
      headerRight={<PlusBtn label="Add manager" onPress={open} />}>
      <SearchBar placeholder={L(ta, 'Search managers…', 'மேலாளர்களைத் தேடு…')} value={q} onChangeText={setQ} />
      <Rows ta={ta} rows={[
        ['Ramesh Babu', `Manara Homes · 18 ${units}`, '92%', 'Active', open],
        ['Farhan Ali', `Manara Center · 12 ${units}`, '88%', 'Active', open],
        ['Vijay Anand', `Grandeur Gold · 10 ${units}`, '95%', 'Active', open],
      ]} />
      <Note>{L(ta,
        'Manager access: assigned property only. Restricted actions need your approval.',
        'மேலாளர் அணுகல்: ஒதுக்கப்பட்ட சொத்து மட்டுமே.')}</Note>
    </AdminScreen>
  );
}

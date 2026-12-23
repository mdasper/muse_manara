// PREVIEW SAMPLE DATA — temporary. Tenants (preview screen 10).
import React, { useState } from 'react';
import { useRouter } from 'expo-router';
import { BottomNavPreview, Chips, Screen, SearchBarPreview, SecRows, st, useLang } from './_preview';

export default function ManagerTenants() {
  const router = useRouter();
  const { L, ta } = useLang();
  const [query, setQuery] = useState('');
  const go = (id) => () => router.push(`/(manager)/tenant/${id}`);
  return (
    <Screen title={L('Tenants', 'குடியிருப்பாளர்கள்')} bottom={<BottomNavPreview active={1} />}>
      <SearchBarPreview
        placeholder={L('Search tenant or unit…', 'குடியிருப்பாளர் அல்லது அலகு தேடு…')}
        value={query} onChangeText={setQuery}
      />
      <Chips data={[L('All', 'அனைத்தும்'), st(ta, 'Paid'), st(ta, 'Pending'), st(ta, 'Overdue')]} active={0} />
      <SecRows rows={[
        ['Arjun Kumar', 'MH-101 · Manara Homes', '₹14,000', 'Paid', go('preview-arjun')],
        ['Divya Nair', 'MH-302 · Manara Homes', '₹18,500', 'Pending', go('preview-divya')],
        ['Lakshmi Venkat', 'MH-202 · Manara Homes', '₹15,000', 'Overdue', go('preview-lakshmi')],
        ['Suresh Menon', 'MH-104 · Manara Homes', '₹13,500', 'Paid', go('preview-suresh')],
        ['Anitha Raj', 'MH-401 · Manara Homes', '₹17,000', 'Paid', go('preview-anitha')],
      ]} />
    </Screen>
  );
}

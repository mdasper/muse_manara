// Preview screen 8 (Admin): Properties — search + 3 photo cards
// (Manara Homes 16/18 ₹2,34,000, Manara Center 10/12 ₹1,86,000,
// Grandeur Gold 8/10 ₹1,20,000). PREVIEW SAMPLE DATA — temporary.
import React, { useState } from 'react';
import { useRouter } from 'expo-router';
import { AdminScreen, L, PlusBtn, PropertyCards, SearchBar, useTa } from './_preview';

export default function PropertiesScreen() {
  const router = useRouter();
  const ta = useTa();
  const [q, setQ] = useState('');
  return (
    <AdminScreen ta={ta} title={L(ta, 'Properties', 'சொத்துகள்')} nav={1}
      headerRight={<PlusBtn label="Add property" onPress={() => router.push('/(admin)/property-form')} />}>
      <SearchBar placeholder={L(ta, 'Search properties…', 'சொத்துகளைத் தேடு…')} value={q} onChangeText={setQ} />
      <PropertyCards ta={ta} onPress={() => router.push('/(admin)/property/sample')} />
    </AdminScreen>
  );
}

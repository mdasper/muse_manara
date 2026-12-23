// Preview screen 10 (Admin): Add / Edit Property — Property photos (3 added),
// Manara Homes, Residential, 18, Enter full address, Tip note, Save CTA.
// PREVIEW SAMPLE DATA — temporary, replace with real backend data later.
import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Building2, Camera, Plus } from 'lucide-react-native';
import { AdminScreen, C, Field, L, Note, SecTitle, useTa } from './_preview';

export default function PropertyFormScreen() {
  const router = useRouter();
  const ta = useTa();
  return (
    <AdminScreen ta={ta} title={L(ta, 'Add / Edit Property', 'சொத்து சேர் / திருத்து')}
      cta={L(ta, 'Save', 'சேமி')} onCta={() => router.back()}>
      <View>
        <SecTitle title={L(ta, 'Property photos', 'சொத்து புகைப்படங்கள்')}
          action={L(ta, '3 added', '3 சேர்க்கப்பட்டது')} />
        <View style={s.photos}>
          <View style={s.photo}><Building2 size={26} color={C.plum} /></View>
          <View style={s.photo}><Camera size={26} color={C.plum} /></View>
          <Pressable style={[s.photo, s.add]} accessibilityLabel="Add photo"><Plus size={26} color={C.plum} /></Pressable>
        </View>
      </View>
      <Field label={L(ta, 'Property name', 'சொத்து பெயர்')} value="Manara Homes" />
      <Field label={L(ta, 'Property type', 'சொத்து வகை')} value={L(ta, 'Residential', 'குடியிருப்பு')} select />
      <Field label={L(ta, 'Total units', 'மொத்த அலகுகள்')} value="18" keyboardType="number-pad" />
      <Field label={L(ta, 'Address', 'முகவரி')} placeholder={L(ta, 'Enter full address', 'முழு முகவரியை உள்ளிடவும்')} />
      <Note>{L(ta, 'Tip: rent can be set per unit after adding.', 'குறிப்பு: ஒவ்வொரு அலகுக்கும் வாடகை தனியாக அமைக்கலாம்.')}</Note>
    </AdminScreen>
  );
}
const s = StyleSheet.create({
  photos: { flexDirection: 'row', gap: 12 },
  photo: { flex: 1, height: 92, borderRadius: 18, backgroundColor: C.lav, alignItems: 'center', justifyContent: 'center' },
  add: { backgroundColor: '#fff', borderWidth: 1.5, borderColor: C.lav2, borderStyle: 'dashed' },
});

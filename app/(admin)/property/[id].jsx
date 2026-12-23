// Preview screen 9 (Admin): Property Detail & Units — Manara Homes · 18 units,
// 16 occupied, Monthly rent ₹2,34,000 · 2 vacant, 89% bar, unit grid
// 101-403 colour-coded, Vacant units 103 ₹14,000 / 303 ₹18,500.
// PREVIEW SAMPLE DATA — temporary, replace with real backend data later.
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { AdminScreen, C, Hero, L, SecRows, Seg, T, st, useTa } from '../_preview';

// PREVIEW SAMPLE DATA — temporary (unitsHTML from preview-script.js)
const UNITS = '101o 102o 103v 104o 105o 201o 202d 203o 204o 205o 301o 302d 303v 304o 305o 401o 402o 403o'.split(' ');
export default function PropertyDetailScreen() {
  const router = useRouter();
  const ta = useTa();
  return (
    <AdminScreen ta={ta} title={L(ta, 'Property Detail & Units', 'சொத்து விவரம் & அலகுகள்')} nav={1}>
      <Hero label={`Manara Homes · 18 ${L(ta, 'units', 'அலகுகள்')}`}
        value={L(ta, '16 occupied', '16 நிரம்பியது')}
        sub={L(ta, 'Monthly rent ₹2,34,000 · 2 vacant', 'மாத வாடகை ₹2,34,000 · 2 காலி')} bar={89} />
      <Seg data={[L(ta, 'All units', 'அனைத்தும்'), st(ta, 'Occupied'), st(ta, 'Vacant')]} />
      <View style={s.box}>
        <View style={s.grid}>
          {UNITS.map((u) => {
            const kind = u.slice(-1); const num = u.slice(0, -1);
            const lab = kind === 'o' ? L(ta, 'Occupied', 'நிரம்பு') : kind === 'v' ? L(ta, 'Vacant', 'காலி') : L(ta, 'Due', 'நிலுவை');
            return (
              <View key={num} style={[s.unit, kind === 'o' && s.occ, kind === 'v' && s.vac, kind === 'd' && s.due]}>
                <T style={[s.unitNum, kind === 'o' && { color: '#fff' }]}>{num}</T>
                <T style={[s.unitLab, kind === 'o' && { color: '#DBD8E3' }]}>{lab}</T>
              </View>
            );
          })}
        </View>
        <View style={s.legend}>
          <T style={s.leg}><T style={{ color: '#5C5470' }}>■ </T>{L(ta, 'Occupied', 'நிரம்பியது')}</T>
          <T style={s.leg}><T style={{ color: '#B3261E' }}>■ </T>{L(ta, 'Rent due', 'வாடகை நிலுவை')}</T>
          <T style={s.leg}><T style={{ color: '#9A6A12' }}>■ </T>{L(ta, 'Vacant', 'காலி')}</T>
        </View>
      </View>
      <SecRows ta={ta} title={L(ta, 'Vacant units', 'காலி அலகுகள்')}
        onAction={() => router.push('/(admin)/tenant-form')}
        rows={[
          [L(ta, 'Unit 103', 'அலகு 103'), `2 BHK · ${L(ta, 'Ready to move', 'குடியேறத் தயார்')}`, '₹14,000', 'Vacant', () => router.push('/(admin)/tenant-form')],
          [L(ta, 'Unit 303', 'அலகு 303'), `3 BHK · ${L(ta, 'Painting done', 'பெயிண்ட் முடிந்தது')}`, '₹18,500', 'Vacant', () => router.push('/(admin)/tenant-form')],
        ]} />
    </AdminScreen>
  );
}
const s = StyleSheet.create({
  box: { backgroundColor: '#fff', borderRadius: 20, borderWidth: 1, borderColor: C.border, padding: 14 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 9 },
  unit: { width: '22%', flexGrow: 1, borderRadius: 14, paddingVertical: 11, alignItems: 'center', borderWidth: 1.5, borderColor: C.border },
  occ: { backgroundColor: '#5C5470', borderColor: '#5C5470' },
  vac: { backgroundColor: '#FBF0D9', borderColor: '#9A6A12', borderStyle: 'dashed' },
  due: { backgroundColor: '#FDECEA', borderColor: 'rgba(179,38,30,.4)' },
  unitNum: { fontSize: 15, fontWeight: '800' },
  unitLab: { fontSize: 10, color: C.muted, fontWeight: '700', marginTop: 1 },
  legend: { flexDirection: 'row', flexWrap: 'wrap', gap: 16, marginTop: 14 },
  leg: { fontSize: 12, color: C.muted, fontWeight: '600' },
});

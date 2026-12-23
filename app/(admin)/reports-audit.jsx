// Preview screen 22 (Admin): Reports & Analytics — Monthly collection 2026
// chart Jul-Dec (62,70,68,78,84,92), Occupancy by property 16/18 89%,
// 10/12 83%, 8/10 80%, ₹4.86L December / 90% Collected / ₹54k Pending.
// PREVIEW SAMPLE DATA — temporary, replace with real backend data later.
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { AdminScreen, C, L, SecTitle, Stats, T, useTa } from './_preview';

export default function ReportsScreen() {
  const ta = useTa();
  const vals = [62, 70, 68, 78, 84, 92]; // PREVIEW SAMPLE DATA
  const labs = ta ? ['ஜூலை', 'ஆக', 'செப்', 'அக்', 'நவ', 'டிச'] : ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const occ = [['Manara Homes', 16, 18], ['Manara Center', 10, 12], ['Grandeur Gold', 8, 10]];
  return (
    <AdminScreen ta={ta} title={L(ta, 'Reports & Analytics', 'அறிக்கைகள் & பகுப்பாய்வு')} nav={2}>
      <View style={s.box}>
        <SecTitle title={L(ta, 'Monthly collection', 'மாதாந்திர வசூல்')} action="2026" />
        <View style={s.chart}>
          {vals.map((v, i) => (
            <View key={labs[i]} style={s.barWrap}>
              <View style={[s.bar, { height: Math.round(v * 0.95) }, i === 5 && { backgroundColor: C.plum }]} />
              <T style={s.barLab}>{labs[i]}</T>
            </View>
          ))}
        </View>
      </View>
      <View style={s.box}>
        <SecTitle title={L(ta, 'Occupancy by property', 'சொத்து வாரியாக நிரம்பிய நிலை')} action="" />
        {occ.map(([name, a, b]) => {
          const pct = Math.round((a / b) * 100);
          return (
            <View key={name} style={{ marginBottom: 14 }}>
              <View style={s.labRow}><T style={s.lab}>{name}</T><T style={s.labSub}>{a}/{b} · {pct}%</T></View>
              <View style={s.track}><View style={[s.fill, { width: `${pct}%` }]} /></View>
            </View>
          );
        })}
      </View>
      <Stats data={[
        ['₹4.86L', L(ta, 'December', 'டிசம்பர்')],
        ['90%', L(ta, 'Collected', 'வசூல்')],
        ['₹54k', L(ta, 'Pending', 'நிலுவை')],
      ]} />
    </AdminScreen>
  );
}
const s = StyleSheet.create({
  box: { backgroundColor: '#fff', borderRadius: 20, borderWidth: 1, borderColor: C.border, padding: 16 },
  chart: { flexDirection: 'row', alignItems: 'flex-end', gap: 10, height: 118, paddingTop: 6 },
  barWrap: { flex: 1, alignItems: 'center', gap: 7 },
  bar: { width: '72%', borderRadius: 8, backgroundColor: C.lav2 },
  barLab: { fontSize: 11.5, color: C.muted, fontWeight: '700' },
  labRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 7 },
  lab: { fontSize: 14, fontWeight: '700' },
  labSub: { fontSize: 12.5, color: C.muted, fontWeight: '600' },
  track: { height: 9, borderRadius: 5, backgroundColor: C.lav, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: 5, backgroundColor: C.muted },
});

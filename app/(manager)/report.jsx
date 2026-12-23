// PREVIEW SAMPLE DATA — temporary. Collection Report (preview screen 22). NEW route.
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { BottomNavPreview, C, Screen, Stats, useLang } from './_preview';

export default function ManagerCollectionReport() {
  const { L, ta } = useLang();
  const vals = [62, 70, 68, 78, 84, 92];
  const labs = ta ? ['ஜூலை', 'ஆக', 'செப்', 'அக்', 'நவ', 'டிச'] : ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return (
    <Screen title={L('Collection Report', 'வசூல் அறிக்கை')} bottom={<BottomNavPreview active={2} />}>
      <View style={styles.box}>
        <View style={styles.secT}>
          <Text style={styles.secTTx}>{L('Monthly collection', 'மாதாந்திர வசூல்')}</Text>
          <Text style={styles.year}>2026</Text>
        </View>
        <View style={styles.chart}>
          {vals.map((v, i) => (
            <View key={labs[i]} style={styles.barCol}>
              <View style={[styles.bar, { height: Math.round(v * 0.95) }]} />
              <Text style={styles.barLab}>{labs[i]}</Text>
            </View>
          ))}
        </View>
      </View>
      <View style={styles.box}>
        <View style={styles.secT}>
          <Text style={styles.secTTx}>{L('Occupancy by property', 'சொத்து வாரியாக நிரம்பிய நிலை')}</Text>
        </View>
        <View style={styles.barRow}>
          <View style={styles.barRowLab}>
            <Text style={styles.rowT}>Manara Homes</Text>
            <Text style={styles.rowS}>16/18 · 89%</Text>
          </View>
          <View style={styles.track}><View style={[styles.trackFill, { width: '89%' }]} /></View>
        </View>
      </View>
      <Stats data={[
        ['₹2.08L', L('December', 'டிசம்பர்')],
        ['89%', L('Collected', 'வசூல்')],
        ['₹26k', L('Pending', 'நிலுவை')],
      ]} />
    </Screen>
  );
}
const styles = StyleSheet.create({
  box: { backgroundColor: C.white, borderWidth: 1, borderColor: C.border, borderRadius: 22, padding: 16 },
  secT: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  secTTx: { fontSize: 16, fontWeight: '800', color: C.plumDark },
  year: { fontSize: 12.5, color: C.gold, fontWeight: '700' },
  chart: { flexDirection: 'row', alignItems: 'flex-end', gap: 10, height: 112 },
  barCol: { flex: 1, alignItems: 'center', gap: 6 },
  bar: { width: '100%', maxWidth: 34, borderRadius: 8, backgroundColor: C.plum },
  barLab: { fontSize: 11, color: C.muted },
  barRow: { gap: 7 },
  barRowLab: { flexDirection: 'row', justifyContent: 'space-between' },
  rowT: { fontSize: 14, fontWeight: '700', color: C.plumDark },
  rowS: { fontSize: 12.5, color: C.muted },
  track: { height: 9, borderRadius: 5, backgroundColor: C.lavSoft, overflow: 'hidden' },
  trackFill: { height: '100%', borderRadius: 5, backgroundColor: C.plum },
});

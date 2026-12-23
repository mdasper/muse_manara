// Preview screen 18 (Admin): Receipt & Share — seal, Rent Receipt ₹14,000,
// Received from Arjun Kumar · MH-101, #MP-2481, December 2026, 24 Dec 2026,
// UPI, Balance due ₹0, PAID stamp, Download / Share.
// PREVIEW SAMPLE DATA — temporary, replace with real backend data later.
import React from 'react';
import { Linking, Share, StyleSheet, View } from 'react-native';
import { Check } from 'lucide-react-native';
import { AdminScreen, Btn2, C, L, T, useTa } from '../_preview';

export default function ReceiptScreen() {
  const ta = useTa();
  const rows = [
    [L(ta, 'Receipt no.', 'ரசீது எண்'), '#MP-2481'],
    [L(ta, 'Month', 'மாதம்'), L(ta, 'December 2026', 'டிசம்பர் 2026')],
    [L(ta, 'Paid on', 'செலுத்திய தேதி'), L(ta, '24 Dec 2026', '24 டிச 2026')],
    [L(ta, 'Mode', 'முறை'), 'UPI'],
    [L(ta, 'Balance due', 'மீதம்'), '₹0'],
  ];
  const share = () => {
    const msg = encodeURIComponent('Manara Properties — Rent Receipt #MP-2481 · ₹14,000 · Arjun Kumar · MH-101 · December 2026 · PAID');
    Linking.openURL(`https://wa.me/?text=${msg}`).catch(() => Share.share({ message: decodeURIComponent(msg) }));
  };
  return (
    <AdminScreen ta={ta} title={L(ta, 'Receipt & Share', 'ரசீது & பகிர்வு')}>
      <View style={s.receipt}>
        <View style={s.seal}><Check size={30} color="#fff" strokeWidth={2.6} /></View>
        <T style={s.title}>{L(ta, 'Rent Receipt', 'வாடகை ரசீது')}</T>
        <T style={s.amt}>₹14,000</T>
        <T style={s.who}>{L(ta, 'Received from Arjun Kumar · MH-101', 'அர்ஜுன் குமார் · MH-101')}</T>
        <View style={s.dash} />
        {rows.map((r) => (
          <View key={r[0]} style={s.kv}><T style={s.kvL}>{r[0]}</T><T style={s.kvV}>{r[1]}</T></View>
        ))}
        <View style={s.stamp}><T style={s.stampTx}>{L(ta, 'PAID', 'செலுத்தப்பட்டது')}</T></View>
      </View>
      <Btn2 no={L(ta, 'Download', 'பதிவிறக்கு')} yes={L(ta, 'Share', 'பகிர்')}
        onNo={() => Share.share({ message: 'Manara Properties — Rent Receipt #MP-2481 · ₹14,000 · PAID' })}
        onYes={share} />
    </AdminScreen>
  );
}
const s = StyleSheet.create({
  receipt: { backgroundColor: '#fff', borderRadius: 24, borderWidth: 1, borderColor: C.border, padding: 22, alignItems: 'center' },
  seal: { width: 64, height: 64, borderRadius: 32, backgroundColor: C.plum, borderWidth: 3, borderColor: C.goldSoft, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 17, fontWeight: '800', marginTop: 14 },
  amt: { fontSize: 34, fontWeight: '800', marginTop: 4 },
  who: { fontSize: 13, color: C.muted, marginTop: 3 },
  dash: { alignSelf: 'stretch', borderTopWidth: 1.5, borderColor: C.lav2, borderStyle: 'dashed', marginVertical: 18 },
  kv: { alignSelf: 'stretch', flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 7 },
  kvL: { fontSize: 13.5, color: C.muted },
  kvV: { fontSize: 14, fontWeight: '700' },
  stamp: { marginTop: 16, borderWidth: 2, borderColor: '#15803D', borderRadius: 10, paddingHorizontal: 16, paddingVertical: 6, transform: [{ rotate: '-6deg' }] },
  stampTx: { color: '#15803D', fontWeight: '800', letterSpacing: 2, fontSize: 14 },
});

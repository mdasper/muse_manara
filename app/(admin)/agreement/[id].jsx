// Admin agreement detail (extra route) in preview style/sample values:
// Arjun Kumar MH-101, agreement journey timeline, renewal note.
// PREVIEW SAMPLE DATA — temporary, replace with real backend data later.
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Check } from 'lucide-react-native';
import { AdminScreen, C, KV, L, Note, T, useTa } from '../_preview';

export default function AgreementDetailScreen() {
  const ta = useTa();
  const steps = [
    [L(ta, 'Agreement signed', 'ஒப்பந்தம் கையெழுத்தானது'), L(ta, '01 Jan 2025 · Advance ₹50,000', '01 ஜன 2025 · முன்பணம் ₹50,000'), 1],
    [L(ta, '11 months completed', '11 மாதங்கள் முடிந்தது'), L(ta, 'Rent paid on time every month', 'ஒவ்வொரு மாதமும் சரியான நேரத்தில்'), 1],
    [L(ta, 'Renewal discussion', 'புதுப்பிப்பு பேச்சு'), L(ta, 'Manager will contact you', 'மேலாளர் தொடர்பு கொள்வார்'), 0],
    [L(ta, 'Agreement ends', 'ஒப்பந்த முடிவு'), L(ta, '31 Dec 2026', '31 டிச 2026'), 0],
  ];
  return (
    <AdminScreen ta={ta} title={L(ta, 'Agreements', 'ஒப்பந்தங்கள்')}>
      <KV title="Arjun Kumar · MH-101" rows={[
        [L(ta, 'Agreement start', 'ஒப்பந்தத் தொடக்கம்'), L(ta, '01 Jan 2025', '01 ஜன 2025')],
        [L(ta, 'Agreement ends', 'ஒப்பந்த முடிவு'), L(ta, '31 Dec 2026', '31 டிச 2026')],
        [L(ta, 'Advance paid', 'முன்பணம்'), '₹50,000'],
        [L(ta, 'Monthly rent', 'மாத வாடகை'), '₹14,000'],
      ]} />
      <View style={s.box}>
        <T style={s.boxTitle}>{L(ta, 'Agreement journey', 'ஒப்பந்தப் பயணம்')}</T>
        {steps.map(([title, sub, done]) => (
          <View key={title} style={s.step}>
            <View style={[s.dot, done && s.dotDone]}>{done ? <Check size={13} color="#fff" strokeWidth={3} /> : null}</View>
            <View style={{ flex: 1 }}><T style={s.stepTitle}>{title}</T><T style={s.stepSub}>{sub}</T></View>
          </View>
        ))}
      </View>
      <Note>{L(ta, 'Renewal: tap to request renewal for another 11 months.', 'புதுப்பிப்பு: மேலும் 11 மாதங்களுக்குக் கோரவும்.')}</Note>
    </AdminScreen>
  );
}
const s = StyleSheet.create({
  box: { backgroundColor: '#fff', borderRadius: 20, borderWidth: 1, borderColor: C.border, padding: 16, gap: 14 },
  boxTitle: { fontSize: 16, fontWeight: '800' },
  step: { flexDirection: 'row', gap: 12, alignItems: 'flex-start' },
  dot: { width: 24, height: 24, borderRadius: 12, borderWidth: 2, borderColor: C.lav2, alignItems: 'center', justifyContent: 'center' },
  dotDone: { backgroundColor: C.plum, borderColor: C.plum },
  stepTitle: { fontSize: 14.5, fontWeight: '700' },
  stepSub: { fontSize: 12.5, color: C.muted, marginTop: 1 },
});

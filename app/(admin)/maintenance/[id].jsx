// Admin maintenance detail (extra route) in preview style/sample values:
// Water leakage MH-202 Urgent, repair progress timeline, Plumber — Selvam.
// PREVIEW SAMPLE DATA — temporary, replace with real backend data later.
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Check } from 'lucide-react-native';
import { AdminScreen, C, L, Rows, T, useTa } from '../_preview';

export default function MaintenanceDetailScreen() {
  const ta = useTa();
  const steps = [
    [L(ta, 'Request raised', 'கோரிக்கை பதிவானது'), L(ta, '22 Dec · Water leakage MH-202', '22 டிச · தண்ணீர் கசிவு MH-202'), 1],
    [L(ta, 'Manager reviewed', 'மேலாளர் பார்த்தார்'), L(ta, '22 Dec · Marked urgent', '22 டிச · அவசரம் எனக் குறித்தார்'), 1],
    [L(ta, 'Technician assigned', 'தொழில்நுட்ப வல்லுநர் ஒதுக்கப்பட்டார்'), L(ta, '23 Dec · Visit at 4 PM', '23 டிச · மாலை 4 மணி வருகை'), 1],
    [L(ta, 'Work completed', 'பணி முடிந்தது'), L(ta, 'Waiting for confirmation', 'உறுதிக்காகக் காத்திருக்கிறது'), 0],
  ];
  return (
    <AdminScreen ta={ta} title={L(ta, 'Maintenance', 'பராமரிப்பு')}>
      <Rows ta={ta} rows={[
        [L(ta, 'Water leakage — bathroom', 'தண்ணீர் கசிவு — குளியலறை'), `MH-202 · ${L(ta, 'Raised by tenant', 'குடியிருப்பாளர் பதிவு')}`, '', 'Urgent'],
      ]} />
      <View style={s.box}>
        <T style={s.boxTitle}>{L(ta, 'Repair progress', 'பழுது முன்னேற்றம்')}</T>
        {steps.map(([title, sub, done]) => (
          <View key={title} style={s.step}>
            <View style={[s.dot, done && s.dotDone]}>{done ? <Check size={13} color="#fff" strokeWidth={3} /> : null}</View>
            <View style={{ flex: 1 }}><T style={s.stepTitle}>{title}</T><T style={s.stepSub}>{sub}</T></View>
          </View>
        ))}
      </View>
      <Rows ta={ta} rows={[
        [L(ta, 'Plumber — Selvam', 'குழாய் பணியாளர் — செல்வம்'), L(ta, 'Assigned technician', 'ஒதுக்கப்பட்டவர்'), '', 'In progress'],
      ]} />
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

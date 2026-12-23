// Preview screen 25 (Admin): Settings & Language — Language English/தமிழ்
// segment + applies-instantly note, 4 toggles, Log out / Save.
// PREVIEW SAMPLE DATA — temporary, replace with real backend data later.
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Globe } from 'lucide-react-native';
import { useAppStore } from '../../src/store/useAppStore';
import { AdminScreen, Btn2, C, L, Seg, T, Toggles, useTa } from './_preview';

export default function SettingsScreen() {
  const router = useRouter();
  const ta = useTa();
  const setLanguage = useAppStore((s) => s.setLanguage);
  const logout = useAppStore((s) => s.logout);
  return (
    <AdminScreen ta={ta} title={L(ta, 'Settings & Language', 'அமைப்புகள் & மொழி')}>
      <View style={s.box}>
        <View style={s.langHead}>
          <Globe size={18} color={C.plum} />
          <T style={s.langTitle}>{L(ta, 'Language', 'மொழி')}</T>
        </View>
        <Seg data={['English', 'தமிழ்']} active={ta ? 1 : 0}
          onSelect={(i) => setLanguage(i === 1 ? 'ta' : 'en')} />
        <T style={s.note}>{L(ta,
          'Applies instantly across the whole app — drawer, dashboard, receipts, everything.',
          'முழு செயலியிலும் உடனே பொருந்தும் — டிராயர், டாஷ்போர்டு, ரசீதுகள் அனைத்தும்.')}</T>
      </View>
      <Toggles rows={[
        [L(ta, 'Rent reminders', 'வாடகை நினைவூட்டல்கள்'), L(ta, 'Before and on due date', 'கடைசி தேதிக்கு முன் மற்றும் அன்று'), 1],
        [L(ta, 'Maintenance alerts', 'பராமரிப்பு எச்சரிக்கைகள்'), L(ta, 'New and urgent requests', 'புதிய மற்றும் அவசரக் கோரிக்கைகள்'), 1],
        [L(ta, 'Light premium theme', 'வெளிர் பிரீமியம் தீம்'), L(ta, 'Ivory surfaces, plum accents', 'ஐவரி மேற்பரப்பு, பிளம் அலங்காரம்'), 1],
        [L(ta, 'Biometric login', 'பயோமெட்ரிக் உள்நுழைவு'), L(ta, 'Face / fingerprint', 'முகம் / கைரேகை'), 0],
      ]} />
      <Btn2 no={L(ta, 'Log out', 'வெளியேறு')} yes={L(ta, 'Save', 'சேமி')}
        onNo={() => { logout(); router.replace('/(auth)/login'); }}
        onYes={() => router.back()} />
    </AdminScreen>
  );
}
const s = StyleSheet.create({
  box: { backgroundColor: '#fff', borderRadius: 20, borderWidth: 1, borderColor: C.border, padding: 16, gap: 12 },
  langHead: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  langTitle: { fontSize: 16, fontWeight: '800' },
  note: { fontSize: 12.5, color: C.muted, lineHeight: 18 },
});

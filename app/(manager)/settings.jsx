// PREVIEW SAMPLE DATA — temporary. Settings & Language (preview screen 25).
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Globe } from 'lucide-react-native';
import { useAppStore } from '../../src/store/useAppStore';
import { Btn2, C, Screen, Toggles, useLang } from './_preview';

export default function ManagerSettings() {
  const router = useRouter();
  const { L, ta } = useLang();
  const setLanguage = useAppStore((s) => s.setLanguage);
  const logout = useAppStore((s) => s.logout);
  return (
    <Screen title={L('Settings & Language', 'அமைப்புகள் & மொழி')}>
      <View style={styles.box}>
        <Text style={styles.secT}><Globe size={15} color={C.plumDark} /> {L('Language', 'மொழி')}</Text>
        <View style={styles.seg}>
          <Pressable style={[styles.segItem, !ta && styles.segOn]} onPress={() => setLanguage && setLanguage('en')}>
            <Text style={[styles.segTx, !ta && styles.segTxOn]}>English</Text>
          </Pressable>
          <Pressable style={[styles.segItem, ta && styles.segOn]} onPress={() => setLanguage && setLanguage('ta')}>
            <Text style={[styles.segTx, ta && styles.segTxOn]}>தமிழ்</Text>
          </Pressable>
        </View>
        <Text style={styles.note}>
          {L('Applies instantly across the whole app — drawer, dashboard, receipts, everything.',
            'முழு செயலியிலும் உடனே பொருந்தும் — டிராயர், டாஷ்போர்டு, ரசீதுகள் அனைத்தும்.')}
        </Text>
      </View>
      <Toggles rows={[
        [L('Rent reminders', 'வாடகை நினைவூட்டல்கள்'), L('Before and on due date', 'கடைசி தேதிக்கு முன் மற்றும் அன்று'), 1],
        [L('Maintenance alerts', 'பராமரிப்பு எச்சரிக்கைகள்'), L('New and urgent requests', 'புதிய மற்றும் அவசரக் கோரிக்கைகள்'), 1],
        [L('Light premium theme', 'வெளிர் பிரீமியம் தீம்'), L('Ivory surfaces, plum accents', 'ஐவரி மேற்பரப்பு, பிளம் அலங்காரம்'), 1],
        [L('Biometric login', 'பயோமெட்ரிக் உள்நுழைவு'), L('Face / fingerprint', 'முகம் / கைரேகை'), 0],
      ]} />
      <Btn2
        no={L('Log out', 'வெளியேறு')} yes={L('Save', 'சேமி')}
        onNo={async () => { await logout(); router.replace('/(auth)/login'); }}
        onYes={() => router.back()}
      />
    </Screen>
  );
}
const styles = StyleSheet.create({
  box: { backgroundColor: C.white, borderWidth: 1, borderColor: C.border, borderRadius: 22, padding: 16, gap: 12 },
  secT: { fontSize: 16, fontWeight: '800', color: C.plumDark },
  seg: { flexDirection: 'row', backgroundColor: C.lavSoft, borderRadius: 14, padding: 4, gap: 4 },
  segItem: { flex: 1, paddingVertical: 9, borderRadius: 11, alignItems: 'center' },
  segOn: { backgroundColor: C.white },
  segTx: { fontSize: 13, color: C.muted, fontWeight: '600' },
  segTxOn: { color: C.plumDark, fontWeight: '800' },
  note: { fontSize: 11.5, color: C.muted, lineHeight: 17 },
});

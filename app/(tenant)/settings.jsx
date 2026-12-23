import React, { useState } from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';
import { Globe } from 'lucide-react-native';
import { useAppStore } from '../../src/store/useAppStore';
import { AppText, Dialog } from '../../src/components/ui';
import { Btn2, CardBox, P, PreviewScreen, Seg, ToggleRows, useL } from './_ui';

// Settings & Language (preview 'settings'). PREVIEW SAMPLE DATA — temporary;
// language + logout logic kept underneath.
export default function TenantSettingsScreen() {
  const router = useRouter();
  const { L, ta } = useL();
  const { setLanguage, logout } = useAppStore();
  const [logoutOpen, setLogoutOpen] = useState(false);
  return (
    <PreviewScreen title="Settings & Language" titleTa="அமைப்புகள் & மொழி">
      <CardBox>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 9, marginBottom: 14 }}>
          <Globe size={20} color={P.plum} />
          <AppText variant="heading" color={P.plumDeep} style={{ fontSize: 18 }}>{L('Language', 'மொழி')}</AppText>
        </View>
        <Seg items={['English', 'தமிழ்']} active={ta ? 1 : 0} onPick={(i) => setLanguage(i === 1 ? 'ta' : 'en')} />
        <AppText variant="small" color={P.muted} style={{ marginTop: 12, lineHeight: 19 }}>
          {L('Applies instantly across the whole app — drawer, dashboard, receipts, everything.',
             'முழு செயலியிலும் உடனே பொருந்தும் — டிராயர், டாஷ்போர்டு, ரசீதுகள் அனைத்தும்.')}
        </AppText>
      </CardBox>
      <ToggleRows rows={[
        [L('Rent reminders', 'வாடகை நினைவூட்டல்கள்'), L('Before and on due date', 'கடைசி தேதிக்கு முன் மற்றும் அன்று'), 1],
        [L('Maintenance alerts', 'பராமரிப்பு எச்சரிக்கைகள்'), L('New and urgent requests', 'புதிய மற்றும் அவசரக் கோரிக்கைகள்'), 1],
        [L('Light premium theme', 'வெளிர் பிரீமியம் தீம்'), L('Ivory surfaces, plum accents', 'ஐவரி மேற்பரப்பு, பிளம் அலங்காரம்'), 1],
        [L('Biometric login', 'பயோமெட்ரிக் உள்நுழைவு'), L('Face / fingerprint', 'முகம் / கைரேகை'), 0],
      ]} />
      <Btn2 left={L('Log out', 'வெளியேறு')} right={L('Save', 'சேமி')}
        onLeft={() => setLogoutOpen(true)} onRight={() => router.back()} />
      <Dialog visible={logoutOpen} title={L('Log out', 'வெளியேறு')} destructive
        confirmLabel={L('Log out', 'வெளியேறு')} cancelLabel={L('Cancel', 'ரத்து')}
        onCancel={() => setLogoutOpen(false)}
        onConfirm={() => { setLogoutOpen(false); logout(); router.replace('/(auth)/login'); }} />
    </PreviewScreen>
  );
}

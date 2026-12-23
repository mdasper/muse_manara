import React from 'react';
import { Linking } from 'react-native';
import { useRouter } from 'expo-router';
import { Phone } from 'lucide-react-native';
import { Btn2, PlumButton, PreviewRows, PreviewScreen, ProfileBox, useL } from './_ui';

// Contact Manager (preview 'contact'). PREVIEW SAMPLE DATA — temporary.
export default function TenantContactScreen() {
  const router = useRouter();
  const { L, st } = useL();
  return (
    <PreviewScreen title="Contact Manager" titleTa="மேலாளரைத் தொடர்பு கொள்"
      footer={<PlumButton title={L('Message Manager', 'மேலாளருக்குச் செய்தி')}
        leftIcon={<Phone size={18} color="#FFFFFF" />}
        onPress={() => void Linking.openURL('https://wa.me/919840000002')} />}>
      <ProfileBox name="Ramesh Babu" sub={L('Manager · Manara Homes', 'மேலாளர் · மனாரா ஹோம்ஸ்')} chip={st('Active')} />
      <Btn2 left={L('Call', 'அழைக்கவும்')} right={L('WhatsApp', 'வாட்ஸ்அப்')}
        onLeft={() => void Linking.openURL('tel:9840000002')}
        onRight={() => void Linking.openURL('https://wa.me/919840000002')} />
      <PreviewRows title={L('Recent messages', 'சமீபத்திய செய்திகள்')} rows={[
        [L('Manager', 'மேலாளர்'), L('Plumber will visit today at 4 PM', 'குழாய் பணியாளர் இன்று மாலை 4 மணிக்கு வருவார்'), '', 'New'],
        [L('You', 'நீங்கள்'), L('Thank you sir', 'நன்றி ஐயா'), '', 'Done'],
      ]} />
      <PlumButton title={L('Emergency Contacts', 'அவசரத் தொடர்புகள்')} variant="secondary"
        onPress={() => router.push('/(tenant)/emergency-contacts')} />
    </PreviewScreen>
  );
}

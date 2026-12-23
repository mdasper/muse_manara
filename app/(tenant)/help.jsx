import React, { useState } from 'react';
import { Linking } from 'react-native';
import { useRouter } from 'expo-router';
import { MessageCircle } from 'lucide-react-native';
import { Note, PlumButton, PreviewRows, PreviewScreen, SearchBar, useL } from './_ui';

// Help & Support (preview 'help'). PREVIEW SAMPLE DATA — temporary.
export default function TenantHelpScreen() {
  const router = useRouter();
  const { L } = useL();
  const [q, setQ] = useState('');
  const all = [
    [L('How do I pay rent?', 'வாடகை எப்படிச் செலுத்துவது?'), 'UPI, card, net banking', '', '', () => router.push('/(tenant)/pay-rent')],
    [L('Where is my receipt?', 'எனது ரசீது எங்கே?'), L('My Receipts section', 'எனது ரசீதுகள் பகுதி'), '', '', () => router.push('/(tenant)/receipts')],
    [L('How to raise a repair?', 'பழுது எப்படிப் பதிவு செய்வது?'), L('Maintenance → Raise', 'பராமரிப்பு → பதிவு'), '', '', () => router.push('/(tenant)/maintenance-new')],
    [L('Change language to Tamil', 'தமிழுக்கு மாற்றவும்'), L('Drawer → Language', 'டிராயர் → மொழி'), '', '', () => router.push('/(tenant)/language')],
  ];
  const rows = all.filter((r) => !q || r[0].toLowerCase().includes(q.toLowerCase()));
  return (
    <PreviewScreen title="Help & Support" titleTa="உதவி & ஆதரவு"
      footer={<PlumButton title={L('Chat with Support', 'ஆதரவுடன் பேசவும்')}
        leftIcon={<MessageCircle size={18} color="#FFFFFF" />}
        onPress={() => void Linking.openURL('https://wa.me/919840000002')} />}>
      <SearchBar placeholder={L('Search help…', 'உதவியைத் தேடு…')} value={q} onChangeText={setQ} />
      <PreviewRows title={L('Common questions', 'பொதுவான கேள்விகள்')} rows={rows} />
      <Note banner="msg" text={L('Still need help? Message your manager anytime.', 'இன்னும் உதவி தேவையா? மேலாளருக்குச் செய்தி அனுப்பவும்.')} />
    </PreviewScreen>
  );
}

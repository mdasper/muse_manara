// PREVIEW SAMPLE DATA — temporary. Help & Support (preview help content,
// linked from Manager profile; not in Manager 25 list).
import React, { useState } from 'react';
import { useRouter } from 'expo-router';
import { MessageCircle } from 'lucide-react-native';
import { Banner, CtaBar, Screen, SearchBarPreview, SecRows, useLang } from './_preview';

export default function ManagerHelp() {
  const router = useRouter();
  const { L } = useLang();
  const [query, setQuery] = useState('');
  return (
    <Screen
      title={L('Help & Support', 'உதவி & ஆதரவு')}
      bottom={(
        <CtaBar
          label={L('Chat with Support', 'ஆதரவுடன் பேசவும்')}
          onPress={() => router.push('/(manager)/notifications')}
          sideIcon={MessageCircle}
          onSide={() => router.push('/(manager)/notifications')}
        />
      )}
    >
      <SearchBarPreview placeholder={L('Search help…', 'உதவியைத் தேடு…')} value={query} onChangeText={setQuery} />
      <SecRows
        title={L('Common questions', 'பொதுவான கேள்விகள்')}
        rows={[
          [L('How do I pay rent?', 'வாடகை எப்படிச் செலுத்துவது?'), 'UPI, card, net banking'],
          [L('Where is my receipt?', 'எனது ரசீது எங்கே?'), L('My Receipts section', 'எனது ரசீதுகள் பகுதி')],
          [L('How to raise a repair?', 'பழுது எப்படிப் பதிவு செய்வது?'), L('Maintenance → Raise', 'பராமரிப்பு → பதிவு')],
          [L('Change language to Tamil', 'தமிழுக்கு மாற்றவும்'), L('Drawer → Language', 'டிராயர் → மொழி')],
        ]}
      />
      <Banner icon={MessageCircle}>
        {L('Still need help? Message your manager anytime.',
          'இன்னும் உதவி தேவையா? மேலாளருக்குச் செய்தி அனுப்பவும்.')}
      </Banner>
    </Screen>
  );
}

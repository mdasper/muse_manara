import React from 'react';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Check, Globe } from 'lucide-react-native';
import { useAppStore } from '../../src/store/useAppStore';
import { PressableScale } from '../../src/components/motion';
import { AppText } from '../../src/components/ui';
import { P, PlumButton, useL } from './_ui';

// Choose Language (preview). Language logic kept underneath.
export default function TenantLanguageScreen() {
  const router = useRouter();
  const { L, ta } = useL();
  const setLanguage = useAppStore((s) => s.setLanguage);
  const options = [
    { key: 'en', glyph: 'A', title: 'English', sub: 'Continue in English' },
    { key: 'ta', glyph: 'அ', title: 'தமிழ்', sub: 'தமிழில் தொடரவும்' },
  ];
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: P.bg }} edges={['top', 'bottom']}>
      <View style={{ flex: 1, paddingHorizontal: 24, paddingTop: 34, paddingBottom: 22, gap: 16 }}>
        <View style={{ width: 64, height: 64, borderRadius: 20, backgroundColor: P.lavenderSoft, alignItems: 'center', justifyContent: 'center' }}>
          <Globe size={32} color={P.plum} />
        </View>
        <AppText variant="display" weight="bold" color={P.plumDeep} style={{ fontSize: 34, lineHeight: 42 }}>
          {L('Choose your\nlanguage', 'உங்கள் மொழியைத்\nதேர்ந்தெடுங்கள்')}
        </AppText>
        <AppText variant="body" color={P.muted} style={{ fontSize: 15.5, lineHeight: 23, marginBottom: 8 }}>
          {L('You can change this anytime from the drawer or settings.', 'டிராயர் அல்லது அமைப்புகளில் எப்போது வேண்டுமானாலும் மாற்றலாம்.')}
        </AppText>
        {options.map((o) => {
          const on = ta === (o.key === 'ta');
          return (
            <PressableScale key={o.key} onPress={() => setLanguage(o.key)}
              style={{ flexDirection: 'row', alignItems: 'center', gap: 15, backgroundColor: P.card, borderWidth: 2, borderColor: on ? P.plum : P.border, borderRadius: 20, padding: 18 }}>
              <View style={{ width: 50, height: 50, borderRadius: 15, backgroundColor: P.lavenderSoft, alignItems: 'center', justifyContent: 'center' }}>
                <AppText weight="bold" color={P.plum} style={{ fontSize: 22 }}>{o.glyph}</AppText>
              </View>
              <View style={{ flex: 1 }}>
                <AppText variant="body" weight="bold" color={P.plumDeep} style={{ fontSize: 18 }}>{o.title}</AppText>
                <AppText variant="small" color={P.muted} style={{ marginTop: 2 }}>{o.sub}</AppText>
              </View>
              {on ? (
                <View style={{ width: 28, height: 28, borderRadius: 14, backgroundColor: P.plum, alignItems: 'center', justifyContent: 'center' }}>
                  <Check size={16} color={P.white} />
                </View>
              ) : null}
            </PressableScale>
          );
        })}
        <View style={{ flex: 1 }} />
        <PlumButton title={`${L('Continue', 'தொடரவும்')} →`} onPress={() => router.push('/(tenant)/login')} />
      </View>
    </SafeAreaView>
  );
}

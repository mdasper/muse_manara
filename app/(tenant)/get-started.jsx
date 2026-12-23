import React from 'react';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Building2 } from 'lucide-react-native';
import { PressableScale } from '../../src/components/motion';
import { AppText } from '../../src/components/ui';
import { P, PlumButton, useL } from './_ui';

// Get Started (preview Tenant onboard). PREVIEW SAMPLE DATA — temporary.
export default function TenantGetStartedScreen() {
  const router = useRouter();
  const { L } = useL();
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: P.bg }} edges={['top', 'bottom']}>
      <View style={{ flex: 1.15, backgroundColor: P.lavenderSoft, alignItems: 'center', justifyContent: 'center' }}>
        <Building2 size={92} color={P.plum} />
        <PressableScale onPress={() => router.push('/(tenant)/language')}
          style={{ position: 'absolute', top: 16, right: 20, backgroundColor: P.card, borderRadius: 999, paddingHorizontal: 16, paddingVertical: 9 }}>
          <AppText variant="small" weight="bold" color={P.plumDeep}>{L('Skip', 'தவிர்')}</AppText>
        </PressableScale>
      </View>
      <View style={{ flex: 1, paddingHorizontal: 24, paddingTop: 26, paddingBottom: 22, gap: 16 }}>
        <AppText variant="display" weight="bold" color={P.plumDeep} style={{ fontSize: 34, lineHeight: 41 }}>
          {L('Collect rent,\nwithout the chase', 'வாடகை வசூல்,\nஅலைச்சல் இல்லாமல்')}
        </AppText>
        <AppText variant="body" color={P.muted} style={{ fontSize: 16, lineHeight: 24 }}>
          {L('Reminders go out automatically, and a premium receipt is generated the moment payment is recorded.',
             'நினைவூட்டல்கள் தானாகச் செல்லும், பணம் பதிவானதும் பிரீமியம் ரசீது தயாராகும்.')}
        </AppText>
        <View style={{ flexDirection: 'row', gap: 7 }}>
          {[0, 1, 2].map((i) => (
            <View key={i} style={{ height: 5, width: i === 0 ? 34 : 18, borderRadius: 3, backgroundColor: i === 0 ? P.plum : P.lavender }} />
          ))}
        </View>
        <View style={{ flex: 1 }} />
        <PlumButton title={`${L('Next', 'அடுத்து')} →`} onPress={() => router.push('/(tenant)/language')} />
      </View>
    </SafeAreaView>
  );
}

import React from 'react';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Building2 } from 'lucide-react-native';
import { PressableScale } from '../../src/components/motion';
import { AppText } from '../../src/components/ui';
import { P, PlumButton, useL } from './_ui';

// Welcome (preview Tenant). PREVIEW SAMPLE DATA — temporary.

function SheetBrand() {
  const { L } = useL();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 13 }}>
      <View style={{ width: 52, height: 52, borderRadius: 16, backgroundColor: P.plum, alignItems: 'center', justifyContent: 'center' }}>
        <Building2 size={26} color={P.white} />
      </View>
      <View>
        <AppText variant="body" weight="bold" color={P.plumDeep} style={{ fontSize: 18 }}>Manara Properties</AppText>
        <AppText variant="small" color={P.muted}>{L('Homes · Center · Grandeur Gold', 'ஹோம்ஸ் · சென்டர் · கிராண்டியர் கோல்ட்')}</AppText>
      </View>
    </View>
  );
}

export default function TenantWelcomeScreen() {
  const router = useRouter();
  const { L } = useL();
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: P.bg }} edges={['top', 'bottom']}>
      <View style={{ flex: 1.15, backgroundColor: P.plumDeep, alignItems: 'center', justifyContent: 'center', gap: 14 }}>
        <Building2 size={92} color="#E3C078" />
        <AppText variant="body" weight="bold" color={P.white} style={{ fontSize: 20 }}>Grandeur Gold</AppText>
      </View>
      <View style={{ flex: 1, paddingHorizontal: 24, paddingTop: 24, paddingBottom: 22, gap: 18 }}>
        <SheetBrand />
        <AppText variant="display" weight="bold" color={P.plumDeep} style={{ fontSize: 34, lineHeight: 41 }}>
          {L('Your properties,\nbeautifully managed', 'உங்கள் சொத்துகள்,\nஅழகாக நிர்வகிக்கப்படும்')}
        </AppText>
        <AppText variant="body" color={P.muted} style={{ fontSize: 16, lineHeight: 24 }}>
          {L('Pay rent, download receipts and raise repairs for your home — in Tamil or English.',
             'வாடகை செலுத்தவும், ரசீதுகள் பெறவும், பழுது பதிவு செய்யவும் — தமிழ் அல்லது ஆங்கிலத்தில்.')}
        </AppText>
        <View style={{ flex: 1 }} />
        <PlumButton title={`${L('Get Started', 'தொடங்குங்கள்')} →`} onPress={() => router.push('/(tenant)/get-started')} />
        <PressableScale onPress={() => router.push('/(tenant)/login')} style={{ alignItems: 'center', paddingVertical: 4 }}>
          <AppText variant="body" color={P.muted}>
            {L('Already have an account?', 'ஏற்கனவே கணக்கு உள்ளதா?')}{' '}
            <AppText variant="body" weight="bold" color={P.plum}>{L('Log in', 'உள்நுழையவும்')}</AppText>
          </AppText>
        </PressableScale>
      </View>
    </SafeAreaView>
  );
}

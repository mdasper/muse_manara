import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ArrowLeft, ShieldCheck } from 'lucide-react-native';
import { PressableScale } from '../../src/components/motion';
import { AppText } from '../../src/components/ui';
import { P, PlumButton, useL } from './_ui';

// OTP Verification (preview: 4 8 _ _, resend 0:24). PREVIEW SAMPLE DATA — temporary.
export default function TenantOtpScreen() {
  const router = useRouter();
  const { L } = useL();
  const [seconds, setSeconds] = useState(24);
  useEffect(() => {
    const t = setInterval(() => setSeconds((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(t);
  }, []);
  const boxes = ['4', '8', '', ''];
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: P.bg }} edges={['top', 'bottom']}>
      <View style={{ flex: 1, paddingHorizontal: 24, paddingTop: 18, paddingBottom: 22, gap: 16 }}>
        <PressableScale onPress={() => router.back()} accessibilityLabel="Back"
          style={{ width: 44, height: 44, borderRadius: 14, backgroundColor: P.card, borderWidth: 1, borderColor: P.border, alignItems: 'center', justifyContent: 'center' }}>
          <ArrowLeft size={21} color={P.plumDeep} />
        </PressableScale>
        <View style={{ width: 72, height: 72, borderRadius: 24, backgroundColor: P.lavenderSoft, alignItems: 'center', justifyContent: 'center', marginTop: 8 }}>
          <ShieldCheck size={38} color={P.plum} />
        </View>
        <AppText variant="display" weight="bold" color={P.plumDeep} style={{ fontSize: 34, lineHeight: 42 }}>
          {L('Verify your\nmobile number', 'உங்கள் கைபேசி எண்ணைச்\nசரிபார்க்கவும்')}
        </AppText>
        <AppText variant="body" color={P.muted} style={{ fontSize: 15.5, lineHeight: 23 }}>
          {L('We sent a 4-digit code to', '4 இலக்கக் குறியீடு அனுப்பப்பட்டது')}{' '}
          <AppText variant="body" weight="bold" color={P.plumDeep}>+91 98400 00011</AppText>
        </AppText>
        <View style={{ flexDirection: 'row', gap: 14, marginTop: 10 }}>
          {boxes.map((b, i) => (
            <View key={i} style={{ width: 64, height: 72, borderRadius: 18, backgroundColor: P.card, borderWidth: 2,
              borderColor: i === 2 ? P.plum : P.border, alignItems: 'center', justifyContent: 'center' }}>
              <AppText weight="bold" color={P.plumDeep} style={{ fontSize: 28 }}>{b || (i === 2 ? '|' : '')}</AppText>
            </View>
          ))}
        </View>
        <AppText variant="body" color={P.muted} style={{ textAlign: 'center', marginTop: 8 }}>
          {L('Resend code in', 'மீண்டும் அனுப்ப')}{' '}
          <AppText variant="body" weight="bold" color={P.plumDeep}>0:{String(seconds).padStart(2, '0')}</AppText>
        </AppText>
        <View style={{ flex: 1 }} />
        <PlumButton title={`${L('Verify & Continue', 'சரிபார்த்து தொடரவும்')} →`} onPress={() => router.replace('/(tenant)')} />
        <AppText variant="small" color={P.muted} style={{ textAlign: 'center' }}>
          {L('Your number stays private and secure.', 'உங்கள் எண் பாதுகாப்பாக இருக்கும்.')}
        </AppText>
      </View>
    </SafeAreaView>
  );
}

import React from 'react';
import { View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Check } from 'lucide-react-native';
import { AppText } from '../../src/components/ui';
import { Btn2, CardBox, KVBox, P, PreviewScreen, useL } from './_ui';

// Payment Success (preview 'success'). PREVIEW SAMPLE DATA — temporary.
export default function TenantPaymentSuccessScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const { L } = useL();
  return (
    <PreviewScreen title="Payment Success" titleTa="பணம் செலுத்தப்பட்டது">
      <CardBox style={{ alignItems: 'center', paddingVertical: 30 }}>
        <View style={{ width: 76, height: 76, borderRadius: 38, backgroundColor: P.plum, alignItems: 'center', justifyContent: 'center' }}>
          <Check size={38} color={P.white} />
        </View>
        <AppText variant="title" color={P.plumDeep} style={{ marginTop: 18, fontSize: 22, textAlign: 'center' }}>
          {L('Payment successful', 'கட்டணம் வெற்றிகரமாகச் செலுத்தப்பட்டது')}
        </AppText>
        <AppText variant="display" weight="bold" color={P.plumDeep} style={{ marginTop: 8, fontSize: 38 }}>₹14,000</AppText>
        <AppText variant="body" color={P.muted} style={{ marginTop: 6 }}>
          {L('December rent · MH-101 · UPI', 'டிசம்பர் வாடகை · MH-101 · UPI')}
        </AppText>
      </CardBox>
      <KVBox rows={[
        [L('Transaction ID', 'பரிவர்த்தனை எண்'), 'TXN88412026'],
        [L('Receipt no.', 'ரசீது எண்'), '#MP-2481'],
        [L('Balance due', 'மீதம்'), '₹0', true],
      ]} />
      <Btn2 left={L('View receipt', 'ரசீது பார்')} right={L('Done', 'முடிந்தது')}
        onLeft={() => router.replace(`/(tenant)/receipt/${id ?? 'preview'}`)}
        onRight={() => router.replace('/(tenant)')} />
    </PreviewScreen>
  );
}

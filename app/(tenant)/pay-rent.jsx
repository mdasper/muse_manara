import React, { useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useAppStore } from '../../src/store/useAppStore';
import { useTenantStore } from '../../src/store/useTenantStore';
import { usePaymentStore } from '../../src/store/usePaymentStore';
import { usePressHaptics } from '../../src/components/motion';
import { AppText } from '../../src/components/ui';
import { CardBox, Field, P, PayOptions, PlumButton, PreviewRows, PreviewScreen, SelectField, useL } from './_ui';

// Pay Rent (preview 'payment'). PREVIEW SAMPLE DATA — temporary display;
// existing addPayment flow kept underneath, then Payment Success screen.
export default function TenantPayRentScreen() {
  const router = useRouter();
  const { L } = useL();
  const user = useAppStore((s) => s.user);
  const { tenants } = useTenantStore();
  const { addPayment } = usePaymentStore();
  const { triggerSuccess } = usePressHaptics();
  const tenant = tenants.find((ten) => ten.id === (user?.tenantId ?? 'ten-sbi')) ?? tenants[0];
  const [mode, setMode] = useState(0);
  const [amount, setAmount] = useState('₹14,000');
  const [notes, setNotes] = useState('');
  const [processing, setProcessing] = useState(false);
  const modes = ['UPI', 'Cash', 'Bank transfer'];
  const handlePay = async () => {
    setProcessing(true);
    await new Promise((r) => setTimeout(r, 900));
    let createdId = 'preview';
    if (tenant) {
      const created = await addPayment({
        tenantId: tenant.id, tenantName: tenant.name, propertyId: tenant.propertyId,
        unitNumber: tenant.unitNumber, month: '2026-12', amount: 14000,
        dueDate: '2026-12-10', paidDate: '2026-12-24', status: 'paid', mode: modes[mode],
      });
      createdId = created.id;
    }
    triggerSuccess();
    setProcessing(false);
    router.replace(`/(tenant)/payment-success?id=${createdId}`);
  };
  if (processing) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: P.bg, justifyContent: 'center', paddingHorizontal: 20 }}>
        <CardBox style={{ alignItems: 'center', paddingVertical: 34 }}>
          <ActivityIndicator size="large" color={P.plum} />
          <AppText variant="title" color={P.plumDeep} style={{ marginTop: 20, fontSize: 24 }}>Processing Payment...</AppText>
        </CardBox>
      </SafeAreaView>
    );
  }
  return (
    <PreviewScreen title="Pay Rent" titleTa="வாடகை செலுத்து" bottomActive={1}
      footer={<PlumButton title={L('Save & Generate Receipt', 'சேமித்து ரசீது உருவாக்கு')} onPress={() => void handlePay()} />}>
      <PreviewRows rows={[[ 'Arjun Kumar', `MH-101 · ${L('December rent', 'டிசம்பர் வாடகை')}`, '₹14,000', 'Pending' ]]} />
      <View>
        <Field label={L('Amount', 'தொகை')} value={amount} onChangeText={setAmount} keyboardType="numeric" />
        <SelectField label={L('Payment date', 'கட்டணத் தேதி')} value={L('24 Dec 2026', '24 டிச 2026')} />
        <Field label={L('Notes', 'குறிப்புகள்')} value={notes} onChangeText={setNotes} placeholder={L('Optional', 'விருப்பம்')} />
      </View>
      <PayOptions active={mode} onPick={setMode} rows={[
        ['UPI', 'GPay / PhonePe / Paytm', L('Fastest', 'வேகமானது')],
        [L('Cash', 'பணம்'), L('Received in hand', 'கையில் பெறப்பட்டது')],
        [L('Bank transfer', 'வங்கி பரிமாற்றம்'), 'NEFT / IMPS'],
      ]} />
      <PlumButton title={L('Payment Methods', 'பணம் செலுத்தும் முறைகள்')} variant="secondary"
        onPress={() => router.push('/(tenant)/pay-methods')} />
    </PreviewScreen>
  );
}

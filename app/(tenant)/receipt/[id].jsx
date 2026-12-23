import React, { useEffect } from 'react';
import { Linking, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import { Check } from 'lucide-react-native';
import { usePaymentStore } from '../../../src/store/usePaymentStore';
import { AppText } from '../../../src/components/ui';
import { Btn2, CardBox, KVBox, P, PreviewScreen, useL } from '../_ui';

// Receipt Detail (preview receiptHTML). PREVIEW SAMPLE DATA — temporary
// display; PDF + WhatsApp share logic kept underneath.
export default function TenantReceiptScreen() {
  const { id } = useLocalSearchParams();
  const { L } = useL();
  const { payments, fetchPayments } = usePaymentStore();
  const payment = payments.find((p) => p.id === id);
  void payment;
  useEffect(() => { if (payments.length === 0) void fetchPayments(); }, [fetchPayments, payments.length]);
  const handleDownloadPdf = async () => {
    const html = '<html><body style="font-family:sans-serif;padding:32px"><h1 style="color:#352F44">Manara Properties</h1><h3>Rent Receipt #MP-2481</h3><hr/><p><strong>Tenant:</strong> Arjun Kumar</p><p><strong>Unit:</strong> MH-101</p><p><strong>Month:</strong> December 2026</p><p><strong>Amount:</strong> ₹14,000</p><p><strong>Paid on:</strong> 24 Dec 2026</p><p><strong>Mode:</strong> UPI</p><p style="color:#16A34A;font-weight:bold;font-size:20px">STATUS: PAID</p></body></html>';
    const { uri } = await Print.printToFileAsync({ html });
    if (await Sharing.isAvailableAsync()) await Sharing.shareAsync(uri);
  };
  const handleShare = () => {
    const msg = 'Manara Properties Receipt #MP-2481%0ATenant: Arjun Kumar%0AUnit: MH-101%0AAmount: ₹14,000%0AStatus: PAID';
    void Linking.openURL(`https://wa.me/?text=${msg}`);
  };
  return (
    <PreviewScreen title="Receipt Detail" titleTa="ரசீது விவரம்" bottomActive={2}>
      <CardBox style={{ alignItems: 'center', paddingVertical: 28 }}>
        <View style={{ width: 64, height: 64, borderRadius: 32, backgroundColor: P.goldSoft, borderWidth: 2, borderColor: P.gold, alignItems: 'center', justifyContent: 'center' }}>
          <Check size={30} color="#9A6A12" />
        </View>
        <AppText variant="title" color={P.plumDeep} style={{ marginTop: 14, fontSize: 22 }}>{L('Rent Receipt', 'வாடகை ரசீது')}</AppText>
        <AppText variant="display" weight="bold" color={P.plumDeep} style={{ marginTop: 6, fontSize: 40 }}>₹14,000</AppText>
        <AppText variant="body" color={P.muted} style={{ marginTop: 5 }}>
          {L('Received from Arjun Kumar · MH-101', 'அர்ஜுன் குமார் · MH-101')}
        </AppText>
        <View style={{ width: '100%', borderTopWidth: 1.5, borderStyle: 'dashed', borderColor: P.lavender, marginVertical: 18 }} />
        <View style={{ width: '100%' }}>
          <KVBox rows={[
            [L('Receipt no.', 'ரசீது எண்'), '#MP-2481'],
            [L('Month', 'மாதம்'), L('December 2026', 'டிசம்பர் 2026')],
            [L('Paid on', 'செலுத்திய தேதி'), L('24 Dec 2026', '24 டிச 2026')],
            [L('Mode', 'முறை'), 'UPI'],
            [L('Balance due', 'மீதம்'), '₹0'],
          ]} />
        </View>
        <View style={{ marginTop: 18, borderWidth: 2, borderColor: P.success, borderRadius: 10, paddingHorizontal: 18, paddingVertical: 7, transform: [{ rotate: '-6deg' }] }}>
          <AppText weight="bold" color={P.success} style={{ fontSize: 17, letterSpacing: 2 }}>{L('PAID', 'செலுத்தப்பட்டது')}</AppText>
        </View>
      </CardBox>
      <Btn2 left={L('Download', 'பதிவிறக்கு')} right={L('Share', 'பகிர்')}
        onLeft={() => void handleDownloadPdf()} onRight={handleShare} />
    </PreviewScreen>
  );
}

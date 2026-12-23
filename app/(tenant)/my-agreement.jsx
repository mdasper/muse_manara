import React from 'react';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import { useAppStore } from '../../src/store/useAppStore';
import { useOperationsStore } from '../../src/store/useOperationsStore';
import { Note, PlumButton, PreviewScreen, TimelineBox, useL } from './_ui';

// My Agreement (preview timeline). PREVIEW SAMPLE DATA — temporary.
// PDF download logic kept underneath.
export default function TenantMyAgreementScreen() {
  const { L } = useL();
  const user = useAppStore((s) => s.user);
  const { agreements } = useOperationsStore();
  void user; void agreements;
  const handleDownload = async () => {
    const html = '<html><body style="font-family:sans-serif;padding:32px"><h1 style="color:#352F44">Manara Properties</h1><h3>Rental Agreement — MH-101</h3><p>Tenant: Arjun Kumar</p><p>Agreement: 01 Jan 2025 – 31 Dec 2026</p><p>Advance paid: ₹50,000</p></body></html>';
    const { uri } = await Print.printToFileAsync({ html });
    if (await Sharing.isAvailableAsync()) await Sharing.shareAsync(uri);
  };
  return (
    <PreviewScreen title="My Agreement" titleTa="எனது ஒப்பந்தம்"
      footer={<PlumButton title={L('Download agreement', 'ஒப்பந்தம் பதிவிறக்கு')} onPress={() => void handleDownload()} />}>
      <TimelineBox title={L('Agreement journey', 'ஒப்பந்தப் பயணம்')} rows={[
        [L('Agreement signed', 'ஒப்பந்தம் கையெழுத்தானது'), L('01 Jan 2025 · Advance ₹50,000', '01 ஜன 2025 · முன்பணம் ₹50,000'), 1],
        [L('11 months completed', '11 மாதங்கள் முடிந்தது'), L('Rent paid on time every month', 'ஒவ்வொரு மாதமும் சரியான நேரத்தில்'), 1],
        [L('Renewal discussion', 'புதுப்பிப்பு பேச்சு'), L('Manager will contact you', 'மேலாளர் தொடர்பு கொள்வார்'), 0],
        [L('Agreement ends', 'ஒப்பந்த முடிவு'), L('31 Dec 2026', '31 டிச 2026'), 0],
      ]} />
      <Note text={L('<b>Renewal:</b> tap to request renewal for another 11 months.', '<b>புதுப்பிப்பு:</b> மேலும் 11 மாதங்களுக்குக் கோரவும்.')} />
    </PreviewScreen>
  );
}

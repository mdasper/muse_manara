import React from 'react';
import { useRouter } from 'expo-router';
import { PreviewRows, PreviewScreen, useL } from './_ui';

// Documents (preview SETS.documents). PREVIEW SAMPLE DATA — temporary.
export default function TenantDocumentsScreen() {
  const router = useRouter();
  const { L } = useL();
  return (
    <PreviewScreen title="Documents" titleTa="ஆவணங்கள்">
      <PreviewRows rows={[
        [L('Rental agreement', 'வாடகை ஒப்பந்தம்'), `PDF · ${L('Signed Jan 2025', 'ஜன 2025 கையெழுத்து')}`, '', 'Done', () => router.push('/(tenant)/my-agreement')],
        [L('ID proof', 'அடையாளச் சான்று'), `Aadhaar · ${L('Verified', 'சரிபார்க்கப்பட்டது')}`, '', 'Done'],
        [L('Advance receipt', 'முன்பண ரசீது'), '₹50,000 · Jan 2025', '', 'Done', () => router.push('/(tenant)/receipt/preview')],
        [L('Police verification', 'காவல் சரிபார்ப்பு'), L('Completed', 'முடிந்தது'), '', 'Done'],
      ]} />
    </PreviewScreen>
  );
}

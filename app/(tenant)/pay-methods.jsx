import React, { useState } from 'react';
import { useRouter } from 'expo-router';
import { Hero, Note, PayOptions, PlumButton, PreviewScreen, useL } from './_ui';

// Payment Methods (preview 'paymethods'). PREVIEW SAMPLE DATA — temporary.
export default function TenantPayMethodsScreen() {
  const router = useRouter();
  const { L } = useL();
  const [mode, setMode] = useState(0);
  return (
    <PreviewScreen title="Payment Methods" titleTa="பணம் செலுத்தும் முறைகள்" bottomActive={1}
      footer={<PlumButton title={L('Pay ₹14,000', '₹14,000 செலுத்து')} onPress={() => router.push('/(tenant)/pay-rent')} />}>
      <Hero label={L('Amount to pay', 'செலுத்த வேண்டிய தொகை')} value="₹14,000"
        sub={L('December rent · MH-101', 'டிசம்பர் வாடகை · MH-101')} />
      <PayOptions active={mode} onPick={setMode} rows={[
        ['UPI', 'GPay / PhonePe / Paytm', L('Fastest', 'வேகமானது')],
        [L('Debit / Credit card', 'டெபிட் / கிரெடிட் கார்டு'), 'Visa · Mastercard · RuPay'],
        [L('Net banking', 'நெட் பேங்கிங்'), L('All major banks', 'அனைத்து முக்கிய வங்கிகள்')],
        [L('Cash to manager', 'மேலாளரிடம் பணம்'), L('Receipt after confirmation', 'உறுதிக்குப் பிறகு ரசீது')],
      ]} />
      <Note banner="shield" text={L('Payments are secure. Receipt is generated instantly.', 'கட்டணங்கள் பாதுகாப்பானவை. ரசீது உடனே உருவாகும்.')} />
    </PreviewScreen>
  );
}

// Preview screen 17 (Admin): Record Payment — Arjun Kumar MH-101 December
// rent ₹14,000 Pending, Amount ₹14,000, 24 Dec 2026, Notes Optional,
// UPI (Fastest) / Cash / Bank transfer, Save & Generate Receipt CTA.
// PREVIEW SAMPLE DATA — temporary, replace with real backend data later.
import React from 'react';
import { useRouter } from 'expo-router';
import { AdminScreen, Field, L, PayOpts, Rows, useTa } from './_preview';

export default function PaymentFormScreen() {
  const router = useRouter();
  const ta = useTa();
  return (
    <AdminScreen ta={ta} title={L(ta, 'Record Payment', 'பணம் பதிவு செய்')}
      cta={L(ta, 'Save & Generate Receipt', 'சேமித்து ரசீது உருவாக்கு')}
      onCta={() => router.push('/(admin)/receipt/sample')}>
      <Rows ta={ta} rows={[
        ['Arjun Kumar', `MH-101 · ${L(ta, 'December rent', 'டிசம்பர் வாடகை')}`, '₹14,000', 'Pending'],
      ]} />
      <Field label={L(ta, 'Amount', 'தொகை')} value="₹14,000" keyboardType="number-pad" />
      <Field label={L(ta, 'Payment date', 'கட்டணத் தேதி')} value={L(ta, '24 Dec 2026', '24 டிச 2026')} select />
      <Field label={L(ta, 'Notes', 'குறிப்புகள்')} placeholder={L(ta, 'Optional', 'விருப்பம்')} />
      <PayOpts rows={[
        ['UPI', 'GPay / PhonePe / Paytm', 1, L(ta, 'Fastest', 'வேகமானது')],
        [L(ta, 'Cash', 'பணம்'), L(ta, 'Received in hand', 'கையில் பெறப்பட்டது'), 0],
        [L(ta, 'Bank transfer', 'வங்கி பரிமாற்றம்'), 'NEFT / IMPS', 0],
      ]} />
    </AdminScreen>
  );
}

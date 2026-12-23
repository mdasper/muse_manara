// Preview screen 13 (Admin): Add / Edit Tenant — Enter tenant name, +91 ,
// Manara Homes, 103 · Vacant, ₹14,000, 01 Jan 2027, SMS/WhatsApp banner, Save.
// PREVIEW SAMPLE DATA — temporary, replace with real backend data later.
import React from 'react';
import { useRouter } from 'expo-router';
import { AdminScreen, Banner, Field, L, st, useTa } from './_preview';

export default function TenantFormScreen() {
  const router = useRouter();
  const ta = useTa();
  return (
    <AdminScreen ta={ta} title={L(ta, 'Add / Edit Tenant', 'குடியிருப்பாளர் சேர் / திருத்து')}
      cta={L(ta, 'Save', 'சேமி')} onCta={() => router.back()}>
      <Field label={L(ta, 'Full name', 'முழுப் பெயர்')} placeholder={L(ta, 'Enter tenant name', 'பெயரை உள்ளிடவும்')} />
      <Field label={L(ta, 'Mobile number', 'கைபேசி எண்')} placeholder="+91 " keyboardType="phone-pad" />
      <Field label={L(ta, 'Assign property', 'சொத்து ஒதுக்கவும்')} value="Manara Homes" select />
      <Field label={L(ta, 'Assign unit', 'அலகு ஒதுக்கவும்')} value={`103 · ${st(ta, 'Vacant')}`} select />
      <Field label={L(ta, 'Monthly rent', 'மாத வாடகை')} value="₹14,000" keyboardType="number-pad" />
      <Field label={L(ta, 'Agreement start', 'ஒப்பந்தத் தொடக்கம்')} value={L(ta, '01 Jan 2027', '01 ஜன 2027')} select />
      <Banner>{L(ta,
        'Login details will be sent to the tenant by SMS / WhatsApp.',
        'உள்நுழைவு விவரங்கள் SMS / WhatsApp மூலம் அனுப்பப்படும்.')}</Banner>
    </AdminScreen>
  );
}

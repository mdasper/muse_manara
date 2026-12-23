// PREVIEW SAMPLE DATA — temporary. Request Add Tenant (preview screen 12).
// Submitting still creates an admin approval request underneath.
import React, { useState } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Lock } from 'lucide-react-native';
import { useAppStore } from '../../src/store/useAppStore';
import { useApprovalStore } from '../../src/store/useApprovalStore';
import { Banner, CtaBar, Field, Screen, st, useLang } from './_preview';

export default function ManagerRequestForm() {
  const { type = 'add_tenant', tenantId } = useLocalSearchParams();
  const router = useRouter();
  const { L, ta } = useLang();
  const user = useAppStore((s) => s.user);
  const createRequest = useApprovalStore((s) => s.createRequest);
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('+91 ');
  const [rent, setRent] = useState('₹14,000');
  const [submitting, setSubmitting] = useState(false);

  const handleSave = async () => {
    if (submitting) return;
    setSubmitting(true);
    try {
      await createRequest({
        type,
        requesterId: user?.id ?? 'user-mgr-1',
        requesterName: user?.name ?? 'Ramesh Babu',
        propertyId: 'prop-homes',
        propertyName: 'Manara Homes',
        tenantId,
        beforePayload: { status: 'vacant' },
        afterPayload: {
          name, phone: mobile,
          rent: Number(String(rent).replace(/[^0-9]/g, '')) || 14000,
          unit: '103',
        },
        reason: 'Request add tenant MH-103',
      });
    } catch { /* preview: still return to requests list */ }
    setSubmitting(false);
    router.push('/(manager)/requests');
  };

  return (
    <Screen
      title={L('Request Add Tenant', 'குடியிருப்பாளர் சேர்க்க கோரிக்கை')}
      bottom={<CtaBar label={L('Save', 'சேமி')} onPress={handleSave} />}
    >
      <Field label={L('Full name', 'முழுப் பெயர்')} value={name} onChangeText={setName}
        placeholder={L('Enter tenant name', 'பெயரை உள்ளிடவும்')} focus />
      <Field label={L('Mobile number', 'கைபேசி எண்')} value={mobile} onChangeText={setMobile} keyboardType="phone-pad" />
      <Field label={L('Assign property', 'சொத்து ஒதுக்கவும்')} value="Manara Homes" select />
      <Field label={L('Assign unit', 'அலகு ஒதுக்கவும்')} value={`103 · ${st(ta, 'Vacant')}`} select />
      <Field label={L('Monthly rent', 'மாத வாடகை')} value={rent} onChangeText={setRent} keyboardType="numeric" />
      <Field label={L('Agreement start', 'ஒப்பந்தத் தொடக்கம்')} value={L('01 Jan 2027', '01 ஜன 2027')} select />
      <Banner icon={Lock}>
        {L('Login details will be sent to the tenant by SMS / WhatsApp.',
          'உள்நுழைவு விவரங்கள் SMS / WhatsApp மூலம் அனுப்பப்படும்.')}
      </Banner>
    </Screen>
  );
}

import React, { useState } from 'react';
import { useRouter } from 'expo-router';
import { useAppStore } from '../../src/store/useAppStore';
import { useTenantStore } from '../../src/store/useTenantStore';
import { usePressHaptics } from '../../src/components/motion';
import { Toast } from '../../src/components/ui';
import { Field, Note, PlumButton, PreviewScreen, useL } from './_ui';

// Edit Profile (preview form 'editProfile'). PREVIEW SAMPLE DATA — temporary
// display values; updateTenant logic kept underneath.
export default function TenantEditContactScreen() {
  const router = useRouter();
  const { L } = useL();
  const user = useAppStore((s) => s.user);
  const { tenants, updateTenant } = useTenantStore();
  const { triggerSuccess } = usePressHaptics();
  const tenant = tenants.find((ten) => ten.id === (user?.tenantId ?? 'ten-sbi')) ?? tenants[0];
  const [name, setName] = useState('Arjun Kumar');
  const [phone, setPhone] = useState('+91 98400 00021');
  const [email, setEmail] = useState('arjun@example.com');
  const [emergencyPhone, setEmergencyPhone] = useState('+91 98400 00022');
  const [toast, setToast] = useState(false);
  const handleSave = async () => {
    if (tenant) await updateTenant(tenant.id, { name, phone, email, emergencyContactPhone: emergencyPhone });
    triggerSuccess();
    setToast(true);
    setTimeout(() => router.back(), 700);
  };
  return (
    <PreviewScreen title="Edit Profile" titleTa="சுயவிவரம் திருத்து"
      footer={<PlumButton title={L('Save', 'சேமி')} onPress={() => void handleSave()} />}>
      <Toast visible={toast} message="Contact details updated!" type="success" onHide={() => setToast(false)} />
      <Field label={L('Full name', 'முழுப் பெயர்')} value={name} onChangeText={setName} />
      <Field label={L('Mobile number', 'கைபேசி எண்')} value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
      <Field label={L('Email', 'மின்னஞ்சல்')} value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
      <Field label={L('Emergency contact', 'அவசரத் தொடர்பு')} value={emergencyPhone} onChangeText={setEmergencyPhone} keyboardType="phone-pad" />
      <Note banner="shield" text={L('Mobile number change needs OTP verification.', 'கைபேசி எண் மாற்றத்திற்கு OTP தேவை.')} />
    </PreviewScreen>
  );
}

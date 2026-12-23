// PREVIEW SAMPLE DATA — temporary. Tenant Detail (preview screen 11).
// Edit actions go through admin approval (request-form), as before.
import React from 'react';
import { Linking } from 'react-native';
import { useRouter } from 'expo-router';
import { Phone } from 'lucide-react-native';
import { CtaBar, KV, ProfileBox, Screen, SecRows, Stats, st, useLang } from '../_preview';

export default function ManagerTenantDetail() {
  const router = useRouter();
  const { L, ta } = useLang();
  return (
    <Screen
      title={L('Tenant Detail', 'குடியிருப்பாளர் விவரம்')}
      bottom={(
        <CtaBar
          label={L('Collect Rent', 'வாடகை வசூலி')}
          onPress={() => router.push('/(manager)/payment-form')}
          sideIcon={Phone}
          onSide={() => Linking.openURL('tel:+919840000021')}
        />
      )}
    >
      <ProfileBox
        name="Arjun Kumar"
        sub={`MH-101 · Manara Homes · ${L('Since Jan 2025', 'ஜன 2025 முதல்')}`}
        chip={`${L('Tenant', 'குடியிருப்பாளர்')} · ${st(ta, 'Active')}`}
      />
      <Stats data={[
        ['₹14,000', L('Rent / mo', 'வாடகை / மாதம்')],
        ['₹0', L('Dues', 'நிலுவை')],
        ['11', L('Payments', 'கட்டணங்கள்')],
      ]} />
      <KV title={L('Agreement', 'ஒப்பந்தம்')} rows={[
        [L('Agreement start', 'ஒப்பந்தத் தொடக்கம்'), L('01 Jan 2025', '01 ஜன 2025')],
        [L('Agreement ends', 'ஒப்பந்த முடிவு'), L('31 Dec 2026', '31 டிச 2026')],
        [L('Advance paid', 'முன்பணம்'), '₹50,000'],
        [L('Notice period', 'அறிவிப்பு காலம்'), L('2 months', '2 மாதங்கள்')],
      ]} />
      <SecRows
        title={L('Recent payments', 'சமீபத்திய கட்டணங்கள்')}
        onViewAll={() => router.push('/(manager)/payments')}
        rows={[
          [L('December rent', 'டிசம்பர் வாடகை'), '05 Dec · UPI', '₹14,000', 'Paid', () => router.push('/(manager)/receipt')],
          [L('November rent', 'நவம்பர் வாடகை'), '04 Nov · UPI', '₹14,000', 'Paid', () => router.push('/(manager)/receipt')],
        ]}
      />
    </Screen>
  );
}

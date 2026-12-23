// Preview screen 15 (Admin): Manager Detail & Assign — Ramesh Babu,
// +91 98400 00011 · Since Mar 2025, Manager chip, property chips,
// 16 Tenants / ₹2.1L Collected / 92% On time, permission toggles.
// (Existing manager-form route serves as the detail/assign screen.)
// PREVIEW SAMPLE DATA — temporary, replace with real backend data later.
import React from 'react';
import { Linking } from 'react-native';
import { useRouter } from 'expo-router';
import { AdminScreen, Chips, L, ProfileCard, Stats, Toggles, useTa } from './_preview';

export default function ManagerDetailScreen() {
  const router = useRouter();
  const ta = useTa();
  return (
    <AdminScreen ta={ta} title={L(ta, 'Manager Detail & Assign', 'மேலாளர் விவரம் & ஒதுக்கீடு')}
      cta={L(ta, 'Collect Rent', 'வாடகை வசூலி')} ctaSide
      onCta={() => router.push('/(admin)/payments')}
      onCtaSide={() => Linking.openURL('tel:+919840000011')}>
      <ProfileCard name="Ramesh Babu"
        sub={`+91 98400 00011 · ${L(ta, 'Since Mar 2025', 'மார்ச் 2025 முதல்')}`}
        chip={L(ta, 'Manager', 'மேலாளர்')} />
      <Chips data={['Manara Homes', 'Manara Center', 'Grandeur Gold']} />
      <Stats data={[
        ['16', L(ta, 'Tenants', 'குடியிருப்பாளர்கள்')],
        ['₹2.1L', L(ta, 'Collected', 'வசூல்')],
        ['92%', L(ta, 'On time', 'சரியான நேரம்')],
      ]} />
      <Toggles rows={[
        [L(ta, 'Collect rent', 'வாடகை வசூலி'), L(ta, 'Record payments for tenants', 'கட்டணங்களைப் பதிவு செய்'), 1],
        [L(ta, 'Add tenant directly', 'நேரடியாகச் சேர்'), L(ta, 'Off = approval required', 'அணைந்தால் அங்கீகாரம் தேவை'), 0],
        [L(ta, 'Edit rent amount', 'வாடகை தொகை திருத்து'), L(ta, 'Off = approval required', 'அணைந்தால் அங்கீகாரம் தேவை'), 0],
      ]} />
    </AdminScreen>
  );
}

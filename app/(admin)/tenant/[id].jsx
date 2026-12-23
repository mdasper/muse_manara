// Preview screen 12 (Admin): Tenant Detail — Arjun Kumar, MH-101 · Manara
// Homes · Since Jan 2025, Tenant · Active, ₹14,000 Rent/mo, ₹0 Dues,
// 11 Payments, Agreement KV, Recent payments, Collect Rent CTA + call.
// PREVIEW SAMPLE DATA — temporary, replace with real backend data later.
import React from 'react';
import { Linking } from 'react-native';
import { useRouter } from 'expo-router';
import { AdminScreen, KV, L, ProfileCard, SecRows, Stats, st, useTa } from '../_preview';

export default function TenantDetailScreen() {
  const router = useRouter();
  const ta = useTa();
  return (
    <AdminScreen ta={ta} title={L(ta, 'Tenant Detail', 'குடியிருப்பாளர் விவரம்')}
      cta={L(ta, 'Collect Rent', 'வாடகை வசூலி')} ctaSide
      onCta={() => router.push('/(admin)/payment-form')}
      onCtaSide={() => Linking.openURL('tel:+919840000021')}>
      <ProfileCard name="Arjun Kumar"
        sub={`MH-101 · Manara Homes · ${L(ta, 'Since Jan 2025', 'ஜன 2025 முதல்')}`}
        chip={`${L(ta, 'Tenant', 'குடியிருப்பாளர்')} · ${st(ta, 'Active')}`} />
      <Stats data={[
        ['₹14,000', L(ta, 'Rent / mo', 'வாடகை / மாதம்')],
        ['₹0', L(ta, 'Dues', 'நிலுவை')],
        ['11', L(ta, 'Payments', 'கட்டணங்கள்')],
      ]} />
      <KV title={L(ta, 'Agreement', 'ஒப்பந்தம்')} rows={[
        [L(ta, 'Agreement start', 'ஒப்பந்தத் தொடக்கம்'), L(ta, '01 Jan 2025', '01 ஜன 2025')],
        [L(ta, 'Agreement ends', 'ஒப்பந்த முடிவு'), L(ta, '31 Dec 2026', '31 டிச 2026')],
        [L(ta, 'Advance paid', 'முன்பணம்'), '₹50,000'],
        [L(ta, 'Notice period', 'அறிவிப்பு காலம்'), L(ta, '2 months', '2 மாதங்கள்')],
      ]} />
      <SecRows ta={ta} title={L(ta, 'Recent payments', 'சமீபத்திய கட்டணங்கள்')}
        onAction={() => router.push('/(admin)/payments')}
        rows={[
          [L(ta, 'December rent', 'டிசம்பர் வாடகை'), '05 Dec · UPI', '₹14,000', 'Paid', () => router.push('/(admin)/receipt/sample')],
          [L(ta, 'November rent', 'நவம்பர் வாடகை'), '04 Nov · UPI', '₹14,000', 'Paid', () => router.push('/(admin)/receipt/sample')],
        ]} />
    </AdminScreen>
  );
}

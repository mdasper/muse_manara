import React from 'react';
import { useRouter } from 'expo-router';
import { useAppStore } from '../../src/store/useAppStore';
import { useTenantStore } from '../../src/store/useTenantStore';
import { usePropertyStore } from '../../src/store/usePropertyStore';
import { Hero, KVBox, PreviewRows, PreviewScreen, useL } from './_ui';

// My Home (preview 'myhome'). PREVIEW SAMPLE DATA — temporary.
export default function TenantMyHomeScreen() {
  const router = useRouter();
  const { L, st } = useL();
  const user = useAppStore((s) => s.user);
  const { tenants } = useTenantStore();
  const { properties } = usePropertyStore();
  void user; void tenants; void properties; // real data underneath; preview values displayed
  return (
    <PreviewScreen title="My Home" titleTa="எனது வீடு">
      <Hero label="MH-101 · Manara Homes" value={`₹14,000 / ${L('month', 'மாதம்')}`}
        sub={L('2 BHK · 950 sq.ft · 1st floor', '2 BHK · 950 சதுர அடி · 1வது தளம்')} bar={72} />
      <KVBox title={L('My home', 'எனது வீடு')} rows={[
        [L('Agreement', 'ஒப்பந்தம்'), L('Jan 2025 – Dec 2026', 'ஜன 2025 – டிச 2026')],
        [L('Advance paid', 'முன்பணம்'), '₹50,000'],
        [L('Notice period', 'அறிவிப்பு காலம்'), L('2 months', '2 மாதங்கள்')],
        [L('December rent', 'டிசம்பர் வாடகை'), st('Pending'), true],
      ]} />
      <PreviewRows title={L('Recent payments', 'சமீபத்திய கட்டணங்கள்')} rows={[
        [L('November rent', 'நவம்பர் வாடகை'), '04 Nov · UPI', '₹14,000', 'Paid', () => router.push('/(tenant)/receipt/preview')],
        [L('October rent', 'அக்டோபர் வாடகை'), '06 Oct · Cash', '₹14,000', 'Paid', () => router.push('/(tenant)/receipt/preview')],
      ]} />
    </PreviewScreen>
  );
}

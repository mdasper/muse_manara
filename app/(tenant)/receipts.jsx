import React, { useEffect, useState } from 'react';
import { useRouter } from 'expo-router';
import { useAppStore } from '../../src/store/useAppStore';
import { usePaymentStore } from '../../src/store/usePaymentStore';
import { PreviewRows, PreviewScreen, SearchBar, useL } from './_ui';

// My Receipts (preview SETS.receipts). PREVIEW SAMPLE DATA — temporary.
export default function TenantReceiptsScreen() {
  const router = useRouter();
  const { L } = useL();
  const user = useAppStore((s) => s.user);
  const { payments, fetchPayments } = usePaymentStore();
  const [q, setQ] = useState('');
  void user;
  useEffect(() => { if (payments.length === 0) void fetchPayments(); }, [fetchPayments, payments.length]);
  const rows = [
    [L('December 2026', 'டிசம்பர் 2026'), '#MP-2481 · UPI · 24 Dec', '₹14,000', 'Paid'],
    [L('November 2026', 'நவம்பர் 2026'), '#MP-2310 · UPI · 04 Nov', '₹14,000', 'Paid'],
    [L('October 2026', 'அக்டோபர் 2026'), '#MP-2145 · Cash · 06 Oct', '₹14,000', 'Paid'],
    [L('September 2026', 'செப்டம்பர் 2026'), '#MP-1988 · UPI · 03 Sep', '₹14,000', 'Paid'],
  ].filter((r) => !q || `${r[0]} ${r[1]}`.toLowerCase().includes(q.toLowerCase()))
   .map((r) => [...r, () => router.push('/(tenant)/receipt/preview')]);
  return (
    <PreviewScreen title="My Receipts" titleTa="எனது ரசீதுகள்" bottomActive={2}>
      <SearchBar placeholder={L('Search receipts…', 'ரசீதுகளைத் தேடு…')} value={q} onChangeText={setQ} />
      <PreviewRows rows={rows} />
    </PreviewScreen>
  );
}

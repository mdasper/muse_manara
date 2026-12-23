import React, { useEffect, useState } from 'react';
import { useRouter } from 'expo-router';
import { useAppStore } from '../../src/store/useAppStore';
import { usePaymentStore } from '../../src/store/usePaymentStore';
import { Hero, PreviewRows, PreviewScreen, Seg, useL } from './_ui';

// Payment History (preview SETS.payments Tenant). PREVIEW SAMPLE DATA — temporary.
export default function TenantPaymentHistoryScreen() {
  const router = useRouter();
  const { L, st } = useL();
  const user = useAppStore((s) => s.user);
  const { payments, fetchPayments } = usePaymentStore();
  const [seg, setSeg] = useState(0);
  void user;
  useEffect(() => { if (payments.length === 0) void fetchPayments(); }, [fetchPayments, payments.length]);
  const all = [
    [L('December rent', 'டிசம்பர் வாடகை'), L('Due 10 Dec', '10 டிச கடைசி'), '₹14,000', 'Pending'],
    [L('November rent', 'நவம்பர் வாடகை'), '04 Nov · UPI', '₹14,000', 'Paid'],
    [L('October rent', 'அக்டோபர் வாடகை'), '06 Oct · Cash', '₹14,000', 'Paid'],
    [L('September rent', 'செப்டம்பர் வாடகை'), '03 Sep · UPI', '₹14,000', 'Paid'],
  ];
  const rows = all.filter((r) => seg === 0 || (seg === 1 ? r[3] === 'Paid' : r[3] === 'Pending'))
    .map((r) => [...r, () => router.push(r[3] === 'Pending' ? '/(tenant)/pay-rent' : '/(tenant)/receipt/preview')]);
  return (
    <PreviewScreen title="Payment History" titleTa="பணம் செலுத்திய வரலாறு" bottomActive={2}>
      <Hero label={L('Paid this year', 'இந்த ஆண்டு செலுத்தியது')} value="₹1,54,000"
        sub={L('11 payments · MH-101', '11 கட்டணங்கள் · MH-101')} bar={92} />
      <Seg items={[L('All', 'அனைத்தும்'), st('Paid'), st('Pending')]} active={seg} onPick={setSeg} />
      <PreviewRows rows={rows} />
    </PreviewScreen>
  );
}

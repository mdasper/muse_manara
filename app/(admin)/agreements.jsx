// Preview screen 19 (Admin): Agreements — Active/Expiring/Expired (Expiring
// on), Arjun Ends 31 Dec 2026 Expiring, Sneha Reddy MC-108 Ends 15 Jan 2027
// Expiring, Karthik Raja Ends 30 Jun 2027 Active, Imran Shaikh GG-301 Ends
// 31 Aug 2027 Active, 2 agreements note. PREVIEW SAMPLE DATA — temporary.
import React from 'react';
import { useRouter } from 'expo-router';
import { AdminScreen, L, Note, Rows, Seg, st, useTa } from './_preview';

export default function AgreementsScreen() {
  const router = useRouter();
  const ta = useTa();
  const open = () => router.push('/(admin)/agreement/sample');
  return (
    <AdminScreen ta={ta} title={L(ta, 'Agreements', 'ஒப்பந்தங்கள்')} nav={1}>
      <Seg active={1} data={[st(ta, 'Active'), L(ta, 'Expiring', 'விரைவில் முடியும்'), L(ta, 'Expired', 'முடிந்தது')]} />
      <Rows ta={ta} rows={[
        ['Arjun Kumar', `MH-101 · ${L(ta, 'Ends 31 Dec 2026', '31 டிச 2026 முடியும்')}`, '', 'Expiring', open],
        ['Sneha Reddy', `MC-108 · ${L(ta, 'Ends 15 Jan 2027', '15 ஜன 2027 முடியும்')}`, '', 'Expiring', open],
        ['Karthik Raja', `MC-110 · ${L(ta, 'Ends 30 Jun 2027', '30 ஜூன் 2027 முடியும்')}`, '', 'Active', open],
        ['Imran Shaikh', `GG-301 · ${L(ta, 'Ends 31 Aug 2027', '31 ஆக 2027 முடியும்')}`, '', 'Active', open],
      ]} />
      <Note>{L(ta,
        '2 agreements expire in the next 30 days. Send renewal reminders?',
        '2 ஒப்பந்தங்கள் 30 நாட்களில் முடிகின்றன.')}</Note>
    </AdminScreen>
  );
}

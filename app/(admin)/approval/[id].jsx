// Admin approval detail (extra route) in preview style/sample values:
// Add new tenant, Ramesh · MH-103 · ₹14,000/mo, Pending, Reject/Approve.
// PREVIEW SAMPLE DATA — temporary, replace with real backend data later.
import React, { useState } from 'react';
import { AdminScreen, Btn2, KV, L, Rows, SecTitle, st, useTa } from '../_preview';

export default function ApprovalDetailScreen() {
  const ta = useTa();
  const [decided, setDecided] = useState('');
  return (
    <AdminScreen ta={ta} title={L(ta, 'Approvals', 'அங்கீகாரங்கள்')}>
      <Rows ta={ta} rows={[
        [L(ta, 'Add new tenant', 'புதிய குடியிருப்பாளர்'), `Ramesh · MH-103 · ₹14,000/${L(ta, 'mo', 'மாதம்')}`, '', 'Pending'],
      ]} />
      <KV title={L(ta, 'Waiting for you', 'உங்களுக்காகக் காத்திருக்கிறது')} rows={[
        [L(ta, 'Assign property', 'சொத்து ஒதுக்கவும்'), 'Manara Homes'],
        [L(ta, 'Assign unit', 'அலகு ஒதுக்கவும்'), `103 · ${st(ta, 'Vacant')}`],
        [L(ta, 'Monthly rent', 'மாத வாடகை'), '₹14,000'],
        [L(ta, 'Agreement start', 'ஒப்பந்தத் தொடக்கம்'), L(ta, '01 Jan 2027', '01 ஜன 2027')],
      ]} />
      <Btn2 no={L(ta, 'Reject', 'நிராகரி')} yes={L(ta, 'Approve', 'அங்கீகரி')}
        onNo={() => setDecided(L(ta, 'Rejected', 'நிராகரிக்கப்பட்டது'))}
        onYes={() => setDecided(st(ta, 'Approved'))} />
      {decided ? <SecTitle title={decided} action="" /> : null}
    </AdminScreen>
  );
}

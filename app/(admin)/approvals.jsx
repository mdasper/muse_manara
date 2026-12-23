// Preview screen 20 (Admin): Approvals — 3 Pending / 12 Approved /
// 1 Rejected, Waiting for you rows, Reject / Approve.
// PREVIEW SAMPLE DATA — temporary, replace with real backend data later.
import React, { useState } from 'react';
import { useRouter } from 'expo-router';
import { AdminScreen, Btn2, L, Rows, SecTitle, Stats, st, useTa } from './_preview';

export default function ApprovalsScreen() {
  const router = useRouter();
  const ta = useTa();
  const [decided, setDecided] = useState('');
  const open = () => router.push('/(admin)/approval/sample');
  return (
    <AdminScreen ta={ta} title={L(ta, 'Approvals', 'அங்கீகாரங்கள்')} nav={3}>
      <Stats data={[
        ['3', st(ta, 'Pending')],
        ['12', st(ta, 'Approved')],
        ['1', L(ta, 'Rejected', 'நிராகரிக்கப்பட்டது')],
      ]} />
      <SecTitle title={L(ta, 'Waiting for you', 'உங்களுக்காகக் காத்திருக்கிறது')} action="" />
      <Rows ta={ta} rows={[
        [L(ta, 'Add new tenant', 'புதிய குடியிருப்பாளர்'), `Ramesh · MH-103 · ₹14,000/${L(ta, 'mo', 'மாதம்')}`, '', 'Pending', open],
        [L(ta, 'Edit rent amount', 'வாடகை தொகை திருத்து'), 'Farhan · MC-108 · ₹16,500 → ₹17,500', '', 'Pending', open],
        [L(ta, 'Remove tenant', 'குடியிருப்பாளர் நீக்கு'), `Vijay · GG-204 · ${L(ta, 'Agreement ended', 'ஒப்பந்தம் முடிந்தது')}`, '', 'Pending', open],
      ]} />
      <Btn2 no={L(ta, 'Reject', 'நிராகரி')} yes={L(ta, 'Approve', 'அங்கீகரி')}
        onNo={() => setDecided(L(ta, 'Rejected', 'நிராகரிக்கப்பட்டது'))}
        onYes={() => setDecided(st(ta, 'Approved'))} />
      {decided ? <SecTitle title={decided} action="" /> : null}
    </AdminScreen>
  );
}

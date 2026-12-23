// PREVIEW SAMPLE DATA — temporary. My Requests & Approvals (preview screen 20).
import React from 'react';
import { useRouter } from 'expo-router';
import { Btn2, Note, Screen, SecRows, Stats, st, useLang } from './_preview';

export default function ManagerRequests() {
  const router = useRouter();
  const { L, ta } = useLang();
  const go = (id) => () => router.push(`/(manager)/request/${id}`);
  return (
    <Screen title={L('My Requests & Approvals', 'எனது கோரிக்கைகள்')}>
      <Stats data={[
        ['2', st(ta, 'Pending')],
        ['9', st(ta, 'Approved')],
        ['0', L('Rejected', 'நிராகரிக்கப்பட்டது')],
      ]} />
      <SecRows
        title={L('Sent to Admin', 'நிர்வாகிக்கு அனுப்பப்பட்டது')}
        rows={[
          [L('Add new tenant', 'புதிய குடியிருப்பாளர்'), `MH-103 · ₹14,000/${L('mo', 'மாதம்')}`, '', 'Pending', go('preview-add')],
          [L('Repair budget', 'பழுது பட்ஜெட்'), `MH-202 · ${L('Plumbing ₹3,500', 'குழாய் பணி ₹3,500')}`, '', 'Pending', go('preview-budget')],
          [L('Painting — Unit 303', 'பெயிண்ட் — அலகு 303'), `MH-303 · ${L('Approved 18 Dec', '18 டிச அங்கீகரிக்கப்பட்டது')}`, '', 'Approved', go('preview-paint')],
        ]}
      />
      <Note>
        {L('Admin reviews your requests. You will get a notification when decided.',
          'நிர்வாகி உங்கள் கோரிக்கைகளைப் பார்ப்பார். முடிவானதும் அறிவிப்பு வரும்.')}
      </Note>
      <Btn2
        no={L('Withdraw', 'திரும்பப் பெறு')} yes={L('New request', 'புதிய கோரிக்கை')}
        onNo={() => router.back()}
        onYes={() => router.push('/(manager)/request-form?type=add_tenant')}
      />
    </Screen>
  );
}

// PREVIEW SAMPLE DATA — temporary. Request detail (from My Requests, screen 20).
// Withdraw/resubmit approval behaviour kept underneath where a real request exists.
import React from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useApprovalStore } from '../../../src/store/useApprovalStore';
import { Btn2, KV, Note, Screen, useLang } from '../_preview';

export default function ManagerRequestDetail() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { L } = useLang();
  const approvals = useApprovalStore((s) => s.approvals);
  const cancelRequest = useApprovalStore((s) => s.cancelRequest);
  const real = (approvals || []).find((a) => a.id === id);
  return (
    <Screen title={L('My Requests & Approvals', 'எனது கோரிக்கைகள்')}>
      <KV title={L('Sent to Admin', 'நிர்வாகிக்கு அனுப்பப்பட்டது')} rows={[
        [L('Add new tenant', 'புதிய குடியிருப்பாளர்'), 'MH-103'],
        [L('Monthly rent', 'மாத வாடகை'), '₹14,000'],
        [L('Assign property', 'சொத்து ஒதுக்கவும்'), 'Manara Homes'],
        [L('Status', 'நிலை'), L('Pending', 'நிலுவையில்')],
      ]} />
      <Note>
        {L('Admin reviews your requests. You will get a notification when decided.',
          'நிர்வாகி உங்கள் கோரிக்கைகளைப் பார்ப்பார். முடிவானதும் அறிவிப்பு வரும்.')}
      </Note>
      <Btn2
        no={L('Withdraw', 'திரும்பப் பெறு')} yes={L('New request', 'புதிய கோரிக்கை')}
        onNo={async () => { if (real && cancelRequest) await cancelRequest(real.id); router.back(); }}
        onYes={() => router.push('/(manager)/request-form?type=add_tenant')}
      />
    </Screen>
  );
}

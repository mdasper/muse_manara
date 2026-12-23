import React, { useState } from 'react';
import { useRouter } from 'expo-router';
import { useAppStore } from '../../src/store/useAppStore';
import { useApprovalStore } from '../../src/store/useApprovalStore';
import { PreviewRows, PreviewScreen, useL } from './_ui';

// Notifications (preview Tenant). PREVIEW SAMPLE DATA — temporary;
// read-state logic kept underneath.
export default function TenantNotificationsScreen() {
  const router = useRouter();
  const { L } = useL();
  const user = useAppStore((s) => s.user);
  const { notifications } = useApprovalStore();
  const [readIds, setReadIds] = useState([]);
  void user; void notifications; void readIds;
  const markRead = (id) => setReadIds((p) => (p.includes(id) ? p : [...p, id]));
  return (
    <PreviewScreen title="Notifications" titleTa="அறிவிப்புகள்">
      <PreviewRows rows={[
        [L('Rent reminder', 'வாடகை நினைவூட்டல்'), L('December rent due 10 Dec', 'டிசம்பர் வாடகை 10 டிச கடைசி'), '₹14,000', 'Pending', () => { markRead(1); router.push('/(tenant)/pay-rent'); }],
        [L('Receipt ready', 'ரசீது தயார்'), L('November rent · #MP-2310', 'நவம்பர் வாடகை · #MP-2310'), '', 'Paid', () => { markRead(2); router.push('/(tenant)/receipt/preview'); }],
        [L('Water tank cleaning', 'தண்ணீர் தொட்டி சுத்தம்'), L('Sunday 9 AM – 12 PM', 'ஞாயிறு காலை 9 – 12'), '', 'New', () => { markRead(3); router.push('/(tenant)/notices'); }],
        [L('Repair update', 'பழுது புதுப்பிப்பு'), L('Manager replied to your request', 'மேலாளர் பதிலளித்தார்'), '', 'In progress', () => { markRead(4); router.push('/(tenant)/maintenance/preview'); }],
      ]} />
    </PreviewScreen>
  );
}

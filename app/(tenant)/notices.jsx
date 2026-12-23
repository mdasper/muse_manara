import React from 'react';
import { useAppStore } from '../../src/store/useAppStore';
import { useApprovalStore } from '../../src/store/useApprovalStore';
import { PreviewRows, PreviewScreen, useL } from './_ui';

// Notices (preview SETS.notices). PREVIEW SAMPLE DATA — temporary.
export default function TenantNoticesScreen() {
  const { L } = useL();
  const user = useAppStore((s) => s.user);
  const notifications = useApprovalStore((s) => s.notifications) ?? [];
  void user; void notifications;
  return (
    <PreviewScreen title="Notices" titleTa="அறிவிப்புகள்">
      <PreviewRows rows={[
        [L('Water tank cleaning', 'தண்ணீர் தொட்டி சுத்தம்'), L('Sunday 9 AM – 12 PM · Manara Homes', 'ஞாயிறு காலை 9 – 12'), '', 'New'],
        [L('Lift maintenance', 'லிஃப்ட் பராமரிப்பு'), L('28 Dec · 2 PM – 5 PM', '28 டிச · மதியம் 2 – 5'), '', 'Pending'],
        [L('Association meeting', 'சங்கக் கூட்டம்'), L('05 Jan · Community hall', '05 ஜன · சமூக அரங்கம்'), '', 'Active'],
      ]} />
    </PreviewScreen>
  );
}

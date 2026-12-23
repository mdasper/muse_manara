// PREVIEW SAMPLE DATA — temporary. Notifications (preview screen 23).
import React, { useEffect } from 'react';
import { useRouter } from 'expo-router';
import { useApprovalStore } from '../../src/store/useApprovalStore';
import { BottomNavPreview, Screen, SecRows, useLang } from './_preview';

export default function ManagerNotifications() {
  const router = useRouter();
  const { L } = useLang();
  const fetchApprovals = useApprovalStore((s) => s.fetchApprovals);
  useEffect(() => { fetchApprovals && fetchApprovals(); }, [fetchApprovals]);
  return (
    <Screen title={L('Notifications', 'அறிவிப்புகள்')} bottom={<BottomNavPreview active={0} />}>
      <SecRows rows={[
        [L('Request approved', 'கோரிக்கை அங்கீகரிக்கப்பட்டது'),
          L('Painting MH-303 · Admin', 'பெயிண்ட் MH-303 · நிர்வாகி'), '', 'Approved',
          () => router.push('/(manager)/requests')],
        [L('Rent received', 'வாடகை பெறப்பட்டது'), 'Arjun Kumar · MH-101 · ₹14,000', '', 'Paid',
          () => router.push('/(manager)/receipt')],
        [L('Urgent repair', 'அவசரப் பழுது'), `MH-202 · ${L('Water leakage', 'தண்ணீர் கசிவு')}`, '', 'Urgent',
          () => router.push('/(manager)/maintenance/preview-leak')],
        [L('Rent due today', 'இன்று வாடகை கடைசி'), 'Divya Nair · MH-302 · ₹18,500', '', 'Pending',
          () => router.push('/(manager)/dues')],
      ]} />
    </Screen>
  );
}

// PREVIEW SAMPLE DATA — temporary. Legacy section route; mirrors preview
// drawer items (screen 7) with exact labels/order.
import React from 'react';
import { useRouter } from 'expo-router';
import { Screen, SecRows, useLang } from './_preview';

export default function ManagerSection() {
  const router = useRouter();
  const { L } = useLang();
  const go = (href) => () => router.push(href);
  return (
    <Screen title={L('Drawer Menu', 'டிராயர் மெனு')}>
      <SecRows rows={[
        [L('Dashboard', 'டாஷ்போர்டு'), 'Ramesh Babu · Manara Homes', '', 'Active', go('/(manager)')],
        [L('Properties & Units', 'சொத்துகள் & அலகுகள்'), 'Manara Homes · 18', '', '', go('/(manager)/properties')],
        [L('Rent & Payments', 'வாடகை & கட்டணங்கள்'), '₹2,08,000 · 89%', '', '', go('/(manager)/payments')],
        [L('Maintenance', 'பராமரிப்பு'), 'MH-202', '', 'Urgent', go('/(manager)/maintenance')],
        [L('Agreements', 'ஒப்பந்தங்கள்'), 'MH-101 · 31 Dec 2026', '', 'Expiring', go('/(manager)/agreements')],
        [L('Notifications', 'அறிவிப்புகள்'), '3', '', 'New', go('/(manager)/notifications')],
        [L('Settings', 'அமைப்புகள்'), L('Language', 'மொழி'), '', '', go('/(manager)/settings')],
      ]} />
    </Screen>
  );
}

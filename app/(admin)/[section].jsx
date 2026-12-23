// Generic admin section route — preview drawer items as a list.
// PREVIEW SAMPLE DATA — temporary, replace with real backend data later.
import React from 'react';
import { useRouter } from 'expo-router';
import { AdminScreen, L, Rows, useTa } from './_preview';

export default function AdminSectionScreen() {
  const router = useRouter();
  const ta = useTa();
  const go = (href) => () => router.push(href);
  return (
    <AdminScreen ta={ta} title={L(ta, 'Dashboard', 'டாஷ்போர்டு')} nav={0}>
      <Rows ta={ta} rows={[
        [L(ta, 'Dashboard', 'டாஷ்போர்டு'), 'Asper · Manara Properties', '', 'Active', go('/(admin)')],
        [L(ta, 'Properties & Units', 'சொத்துகள் & அலகுகள்'), 'Manara Homes · Manara Center · Grandeur Gold', '', '', go('/(admin)/properties')],
        [L(ta, 'Rent & Payments', 'வாடகை & கட்டணங்கள்'), '₹4,86,000 · December 2026', '', '', go('/(admin)/payments')],
        [L(ta, 'Maintenance', 'பராமரிப்பு'), 'MH-202 · Water leakage', '', 'Urgent', go('/(admin)/maintenance')],
        [L(ta, 'Agreements', 'ஒப்பந்தங்கள்'), 'MH-101 · Ends 31 Dec 2026', '', 'Expiring', go('/(admin)/agreements')],
        [L(ta, 'Notifications', 'அறிவிப்புகள்'), 'Arjun Kumar · ₹14,000', '', '', go('/(admin)/notifications')],
        [L(ta, 'Settings', 'அமைப்புகள்'), ta ? 'தமிழ்' : 'English', '', '', go('/(admin)/settings')],
      ]} />
    </AdminScreen>
  );
}

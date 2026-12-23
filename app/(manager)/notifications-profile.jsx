// PREVIEW SAMPLE DATA — temporary. Legacy combined route; mirrors preview
// Notifications (23) + Profile (24) sample content.
import React from 'react';
import { useRouter } from 'expo-router';
import { BottomNavPreview, ProfileBox, Screen, SecRows, useLang } from './_preview';

export default function ManagerNotificationsProfile() {
  const router = useRouter();
  const { L, ta } = useLang();
  return (
    <Screen title={L('Notifications', 'அறிவிப்புகள்')} bottom={<BottomNavPreview active={0} />}>
      <ProfileBox
        name="Ramesh Babu"
        sub={L('Manager · Manara Homes', 'மேலாளர் · மனாரா ஹோம்ஸ்')}
        chip={L('Manager', 'மேலாளர்')}
      />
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
        [L('Language', 'மொழி'), ta ? 'தமிழ்' : 'English', '', '',
          () => router.push('/(manager)/settings')],
      ]} />
    </Screen>
  );
}

// PREVIEW SAMPLE DATA — temporary. Profile (preview screen 24).
import React from 'react';
import { useRouter } from 'expo-router';
import { BottomNavPreview, ProfileBox, Screen, SecRows, useLang } from './_preview';

export default function ManagerProfile() {
  const router = useRouter();
  const { L, ta } = useLang();
  return (
    <Screen title={L('Profile', 'சுயவிவரம்')} bottom={<BottomNavPreview active={3} />}>
      <ProfileBox
        name="Ramesh Babu"
        sub={L('Manager · Manara Homes', 'மேலாளர் · மனாரா ஹோம்ஸ்')}
        chip={L('Manager', 'மேலாளர்')}
      />
      <SecRows rows={[
        [L('Edit profile', 'சுயவிவரம் திருத்து'), L('Name, mobile, email', 'பெயர், கைபேசி, மின்னஞ்சல்'), '', '',
          () => router.push('/(manager)/settings')],
        [L('Language', 'மொழி'), ta ? 'தமிழ்' : 'English', '', '',
          () => router.push('/(manager)/settings')],
        [L('Notifications', 'அறிவிப்புகள்'), L('Rent, repairs, notices', 'வாடகை, பழுதுகள், அறிவிப்புகள்'), '', '',
          () => router.push('/(manager)/notifications')],
        [L('Help & support', 'உதவி & ஆதரவு'), L('FAQ and contact', 'கேள்விகள் மற்றும் தொடர்பு'), '', '',
          () => router.push('/(manager)/help')],
      ]} />
    </Screen>
  );
}

// Preview screen 24 (Admin): Profile — Asper, Owner · Manara Properties,
// Admin chip, Edit profile / Language English / Notifications / Help rows.
// PREVIEW SAMPLE DATA — temporary, replace with real backend data later.
import React from 'react';
import { useRouter } from 'expo-router';
import { AdminScreen, L, ProfileCard, Rows, useTa } from './_preview';

export default function ProfileScreen() {
  const router = useRouter();
  const ta = useTa();
  return (
    <AdminScreen ta={ta} title={L(ta, 'Profile', 'சுயவிவரம்')} nav={3}>
      <ProfileCard name="Asper"
        sub={L(ta, 'Owner · Manara Properties', 'உரிமையாளர் · மனாரா ப்ராப்பர்டீஸ்')}
        chip={L(ta, 'Admin', 'நிர்வாகி')} />
      <Rows ta={ta} rows={[
        [L(ta, 'Edit profile', 'சுயவிவரம் திருத்து'), L(ta, 'Name, mobile, email', 'பெயர், கைபேசி, மின்னஞ்சல்'), '', '', () => router.push('/(admin)/settings')],
        [L(ta, 'Language', 'மொழி'), ta ? 'தமிழ்' : 'English', '', '', () => router.push('/(admin)/settings')],
        [L(ta, 'Notifications', 'அறிவிப்புகள்'), L(ta, 'Rent, repairs, notices', 'வாடகை, பழுதுகள், அறிவிப்புகள்'), '', '', () => router.push('/(admin)/notifications')],
        [L(ta, 'Help & support', 'உதவி & ஆதரவு'), L(ta, 'FAQ and contact', 'கேள்விகள் மற்றும் தொடர்பு'), '', '', () => router.push('/(admin)/settings')],
      ]} />
    </AdminScreen>
  );
}

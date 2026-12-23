import React from 'react';
import { useRouter } from 'expo-router';
import { useAppStore } from '../../src/store/useAppStore';
import { PreviewRows, PreviewScreen, ProfileBox, useL } from './_ui';

// Profile (preview Tenant). PREVIEW SAMPLE DATA — temporary.
export default function TenantProfileScreen() {
  const router = useRouter();
  const { L, ta } = useL();
  const user = useAppStore((s) => s.user);
  void user;
  return (
    <PreviewScreen title="Profile" titleTa="சுயவிவரம்" bottomActive={3}>
      <ProfileBox name="Arjun Kumar" sub="MH-101 · Manara Homes" chip={L('Tenant', 'குடியிருப்பாளர்')} />
      <PreviewRows rows={[
        [L('Edit profile', 'சுயவிவரம் திருத்து'), L('Name, mobile, email', 'பெயர், கைபேசி, மின்னஞ்சல்'), '', '', () => router.push('/(tenant)/edit-profile')],
        [L('Language', 'மொழி'), ta ? 'தமிழ்' : 'English', '', '', () => router.push('/(tenant)/language')],
        [L('Notifications', 'அறிவிப்புகள்'), L('Rent, repairs, notices', 'வாடகை, பழுதுகள், அறிவிப்புகள்'), '', '', () => router.push('/(tenant)/notifications')],
        [L('Help & support', 'உதவி & ஆதரவு'), L('FAQ and contact', 'கேள்விகள் மற்றும் தொடர்பு'), '', '', () => router.push('/(tenant)/help')],
      ]} />
    </PreviewScreen>
  );
}

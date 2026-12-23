// PREVIEW SAMPLE DATA — temporary. Dues & Reminders (preview screen 16).
import React from 'react';
import { Linking } from 'react-native';
import { useRouter } from 'expo-router';
import { Bell } from 'lucide-react-native';
import { Banner, BottomNavPreview, Hero, Screen, SecRows, useLang } from './_preview';

export default function ManagerDues() {
  const router = useRouter();
  const { L } = useLang();
  const remind = (name, amt) => () => Linking.openURL(
    `https://wa.me/?text=${encodeURIComponent(`Manara Properties: ${name}, rent due ${amt}. Please pay at the earliest.`)}`,
  );
  return (
    <Screen title={L('Dues & Reminders', 'நிலுவைகள் & நினைவூட்டல்கள்')} bottom={<BottomNavPreview active={1} />}>
      <Hero
        label={L('Total dues · Manara Homes', 'மொத்த நிலுவை · மனாரா ஹோம்ஸ்')}
        value="₹26,000"
        sub={L('2 tenants · oldest 5 days', '2 பேர் · பழையது 5 நாட்கள்')}
      />
      <SecRows
        title={L('Send reminder', 'நினைவூட்டல் அனுப்பு')}
        onViewAll={() => router.push('/(manager)/payments')}
        rows={[
          ['Divya Nair', `MH-302 · ${L('Due today', 'இன்று கடைசி')}`, '₹18,500', 'Pending', remind('Divya Nair', '₹18,500')],
          ['Lakshmi Venkat', `MH-202 · ${L('Balance · 5 days late', 'மீதம் · 5 நாட்கள் தாமதம்')}`, '₹7,500', 'Overdue', remind('Lakshmi Venkat', '₹7,500')],
        ]}
      />
      <Banner icon={Bell}>
        {L('One tap sends a polite WhatsApp reminder with the amount and due date.',
          'ஒரு தட்டில் WhatsApp நினைவூட்டல் செல்லும்.')}
      </Banner>
    </Screen>
  );
}

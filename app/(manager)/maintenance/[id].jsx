// PREVIEW SAMPLE DATA — temporary. Maintenance Detail (preview screen 18).
import React from 'react';
import { useRouter } from 'expo-router';
import { Screen, SecRows, Timeline, useLang } from '../_preview';

export default function ManagerMaintenanceDetail() {
  const router = useRouter();
  const { L } = useLang();
  return (
    <Screen title={L('Maintenance Detail', 'பராமரிப்பு விவரம்')}>
      <Timeline title={L('Repair progress', 'பழுது முன்னேற்றம்')} rows={[
        [L('Request raised', 'கோரிக்கை பதிவானது'), L('22 Dec · Water leakage MH-202', '22 டிச · தண்ணீர் கசிவு MH-202'), 1],
        [L('Manager reviewed', 'மேலாளர் பார்த்தார்'), L('22 Dec · Marked urgent', '22 டிச · அவசரம் எனக் குறித்தார்'), 1],
        [L('Technician assigned', 'தொழில்நுட்ப வல்லுநர் ஒதுக்கப்பட்டார்'), L('23 Dec · Visit at 4 PM', '23 டிச · மாலை 4 மணி வருகை'), 1],
        [L('Work completed', 'பணி முடிந்தது'), L('Waiting for confirmation', 'உறுதிக்காகக் காத்திருக்கிறது'), 0],
      ]} />
      <SecRows rows={[
        [L('Plumber — Selvam', 'குழாய் பணியாளர் — செல்வம்'), L('Assigned technician', 'ஒதுக்கப்பட்டவர்'), '', 'In progress',
          () => router.push('/(manager)/maintenance-form')],
      ]} />
    </Screen>
  );
}

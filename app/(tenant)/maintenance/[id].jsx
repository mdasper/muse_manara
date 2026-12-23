import React from 'react';
import { Linking } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useOperationsStore } from '../../../src/store/useOperationsStore';
import { Btn2, PreviewRows, PreviewScreen, TimelineBox, useL } from '../_ui';

// Maintenance Status / Detail (preview timeline). PREVIEW SAMPLE DATA —
// temporary display; store lookup kept underneath.
export default function TenantMaintenanceDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { L } = useL();
  const { maintenance, updateMaintenance } = useOperationsStore();
  const item = maintenance.find((m) => m.id === id);
  void item; void updateMaintenance;
  return (
    <PreviewScreen title="Maintenance Status" titleTa="பராமரிப்பு நிலை"
      footer={<Btn2 left={L('Call Manager', 'மேலாளரை அழைக்கவும்')} right={L('Message Manager', 'மேலாளருக்குச் செய்தி')}
        onLeft={() => void Linking.openURL('tel:9840000002')}
        onRight={() => router.push('/(tenant)/contact')} />}>
      <TimelineBox title={L('Repair progress', 'பழுது முன்னேற்றம்')} rows={[
        [L('Request raised', 'கோரிக்கை பதிவானது'), L('22 Dec · Water leakage MH-202', '22 டிச · தண்ணீர் கசிவு MH-202'), 1],
        [L('Manager reviewed', 'மேலாளர் பார்த்தார்'), L('22 Dec · Marked urgent', '22 டிச · அவசரம் எனக் குறித்தார்'), 1],
        [L('Technician assigned', 'தொழில்நுட்ப வல்லுநர் ஒதுக்கப்பட்டார்'), L('23 Dec · Visit at 4 PM', '23 டிச · மாலை 4 மணி வருகை'), 1],
        [L('Work completed', 'பணி முடிந்தது'), L('Waiting for confirmation', 'உறுதிக்காகக் காத்திருக்கிறது'), 0],
      ]} />
      <PreviewRows rows={[
        [L('Plumber — Selvam', 'குழாய் பணியாளர் — செல்வம்'), L('Assigned technician', 'ஒதுக்கப்பட்டவர்'), '', 'In progress'],
      ]} />
    </PreviewScreen>
  );
}

// PREVIEW SAMPLE DATA — temporary. Maintenance Requests (preview screen 17).
import React from 'react';
import { useRouter } from 'expo-router';
import { BottomNavPreview, Screen, SecRows, Seg, st, useLang } from './_preview';

export default function ManagerMaintenance() {
  const router = useRouter();
  const { L, ta } = useLang();
  const go = (id) => () => router.push(`/(manager)/maintenance/${id}`);
  return (
    <Screen title={L('Maintenance Requests', 'பராமரிப்பு கோரிக்கைகள்')} bottom={<BottomNavPreview active={1} />}>
      <Seg data={[L('Open', 'திறந்தவை'), st(ta, 'In progress'), st(ta, 'Resolved')]} active={0} />
      <SecRows rows={[
        [L('Water leakage — bathroom', 'தண்ணீர் கசிவு — குளியலறை'),
          `MH-202 · ${L('Raised by tenant', 'குடியிருப்பாளர் பதிவு')}`, '', 'Urgent', go('preview-leak')],
        [L('Fan repair', 'மின்விசிறி பழுது'),
          `MH-104 · ${L('Electrician assigned', 'மின்சாரப் பணியாளர் ஒதுக்கப்பட்டார்')}`, '', 'In progress', go('preview-fan')],
        [L('Painting — Unit 303', 'பெயிண்ட் — அலகு 303'),
          `MH-303 · ${L('Completed 20 Dec', '20 டிச முடிந்தது')}`, '', 'Resolved', go('preview-paint')],
      ]} />
    </Screen>
  );
}

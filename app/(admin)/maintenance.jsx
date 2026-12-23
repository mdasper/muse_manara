// Preview screen 21 (Admin): Maintenance — Open/In progress/Resolved,
// Water leakage MH-202 Urgent, AC not cooling GG-301 In progress,
// Lift service due Manara Center Pending, Painting — Unit 303 Resolved.
// PREVIEW SAMPLE DATA — temporary, replace with real backend data later.
import React from 'react';
import { useRouter } from 'expo-router';
import { AdminScreen, L, Rows, Seg, st, useTa } from './_preview';

export default function MaintenanceScreen() {
  const router = useRouter();
  const ta = useTa();
  const open = () => router.push('/(admin)/maintenance/sample');
  return (
    <AdminScreen ta={ta} title={L(ta, 'Maintenance', 'பராமரிப்பு')} nav={1}>
      <Seg data={[L(ta, 'Open', 'திறந்தவை'), st(ta, 'In progress'), st(ta, 'Resolved')]} />
      <Rows ta={ta} rows={[
        [L(ta, 'Water leakage — bathroom', 'தண்ணீர் கசிவு — குளியலறை'), `MH-202 · ${L(ta, 'Raised by tenant', 'குடியிருப்பாளர் பதிவு')}`, '', 'Urgent', open],
        [L(ta, 'AC not cooling', 'AC குளிரவில்லை'), `GG-301 · ${L(ta, 'Technician assigned', 'தொழில்நுட்ப வல்லுநர் ஒதுக்கப்பட்டார்')}`, '', 'In progress', open],
        [L(ta, 'Lift service due', 'லிஃப்ட் சேவை'), `Manara Center · ${L(ta, 'Monthly check', 'மாதாந்திர சோதனை')}`, '', 'Pending', open],
        [L(ta, 'Painting — Unit 303', 'பெயிண்ட் — அலகு 303'), `MH-303 · ${L(ta, 'Completed 20 Dec', '20 டிச முடிந்தது')}`, '', 'Resolved', open],
      ]} />
    </AdminScreen>
  );
}

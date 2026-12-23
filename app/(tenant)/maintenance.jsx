import React, { useEffect, useState } from 'react';
import { useRouter } from 'expo-router';
import { useAppStore } from '../../src/store/useAppStore';
import { useOperationsStore } from '../../src/store/useOperationsStore';
import { PlumButton, PreviewRows, PreviewScreen, Seg, useL } from './_ui';

// Maintenance list (preview SETS.maintenance). PREVIEW SAMPLE DATA — temporary.
export default function TenantMaintenanceScreen() {
  const router = useRouter();
  const { L, st } = useL();
  const user = useAppStore((s) => s.user);
  const { maintenance, fetchOperations } = useOperationsStore();
  const [seg, setSeg] = useState(0);
  void user;
  useEffect(() => { if (maintenance.length === 0) void fetchOperations(); }, [fetchOperations, maintenance.length]);
  const all = [
    [L('Water leakage — bathroom', 'தண்ணீர் கசிவு — குளியலறை'), `MH-202 · ${L('Raised by tenant', 'குடியிருப்பாளர் பதிவு')}`, '', 'Urgent'],
    [L('AC not cooling', 'AC குளிரவில்லை'), `GG-301 · ${L('Technician assigned', 'தொழில்நுட்ப வல்லுநர் ஒதுக்கப்பட்டார்')}`, '', 'In progress'],
    [L('Lift service due', 'லிஃப்ட் சேவை'), `Manara Center · ${L('Monthly check', 'மாதாந்திர சோதனை')}`, '', 'Pending'],
    [L('Painting — Unit 303', 'பெயிண்ட் — அலகு 303'), `MH-303 · ${L('Completed 20 Dec', '20 டிச முடிந்தது')}`, '', 'Resolved'],
  ];
  const rows = all.filter((r) => seg === 0 ? r[3] !== 'Resolved' : seg === 1 ? r[3] === 'In progress' : r[3] === 'Resolved')
    .map((r) => [...r, () => router.push('/(tenant)/maintenance/preview')]);
  return (
    <PreviewScreen title="Maintenance" titleTa="பராமரிப்பு"
      footer={<PlumButton title={L('Raise Maintenance', 'பராமரிப்பு கோரிக்கை')} onPress={() => router.push('/(tenant)/maintenance-new')} />}>
      <Seg items={[L('Open', 'திறந்தவை'), st('In progress'), st('Resolved')]} active={seg} onPick={setSeg} />
      <PreviewRows rows={rows} />
    </PreviewScreen>
  );
}

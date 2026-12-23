// PREVIEW SAMPLE DATA — temporary. Units & Occupancy (preview screen 9).
// Assigned-property scoping: manager sees Manara Homes only (preview data).
import React from 'react';
import { useRouter } from 'expo-router';
import { BottomNavPreview, Hero, Screen, SecRows, Seg, UnitsGrid, st, useLang } from '../_preview';

export default function ManagerUnits() {
  const router = useRouter();
  const { L, ta } = useLang();
  return (
    <Screen title={L('Units & Occupancy', 'அலகுகள் & நிரம்பிய நிலை')} bottom={<BottomNavPreview active={1} />}>
      <Hero
        label={`Manara Homes · 18 ${L('units', 'அலகுகள்')}`}
        value={L('16 occupied', '16 நிரம்பியது')}
        sub={L('Monthly rent ₹2,34,000 · 2 vacant', 'மாத வாடகை ₹2,34,000 · 2 காலி')}
        bar={89}
      />
      <Seg data={[L('All units', 'அனைத்தும்'), st(ta, 'Occupied'), st(ta, 'Vacant')]} active={0} />
      <UnitsGrid onUnit={() => router.push('/(manager)/tenants')} />
      <SecRows
        title={L('Vacant units', 'காலி அலகுகள்')}
        rows={[
          [L('Unit 103', 'அலகு 103'), `2 BHK · ${L('Ready to move', 'குடியேறத் தயார்')}`, '₹14,000', 'Vacant',
            () => router.push('/(manager)/request-form?type=add_tenant')],
          [L('Unit 303', 'அலகு 303'), `3 BHK · ${L('Painting done', 'பெயிண்ட் முடிந்தது')}`, '₹18,500', 'Vacant',
            () => router.push('/(manager)/request-form?type=add_tenant')],
        ]}
      />
    </Screen>
  );
}

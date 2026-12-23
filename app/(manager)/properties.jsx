// PREVIEW SAMPLE DATA — temporary. My Properties (preview screen 8).
import React from 'react';
import { useRouter } from 'expo-router';
import { BottomNavPreview, Note, PropCard, Screen, Stats, useLang } from './_preview';

export default function ManagerProperties() {
  const router = useRouter();
  const { L } = useLang();
  return (
    <Screen title={L('My Properties', 'எனது சொத்துகள்')} bottom={<BottomNavPreview active={1} />}>
      <PropCard
        name="Manara Homes"
        loc={L('Residential · 18 units', 'குடியிருப்பு · 18 அலகுகள்')}
        occ="16" total="18" rent="₹2,34,000"
        onPress={() => router.push('/(manager)/property/preview-homes')}
      />
      <Stats data={[
        ['16', L('Tenants', 'குடியிருப்பாளர்கள்')],
        ['2', L('Vacant', 'காலி')],
        ['89%', L('Collected', 'வசூல்')],
      ]} />
      <Note>
        {L('Manara Homes only is assigned to you. Request Admin for more access.',
          'மனாரா ஹோம்ஸ் மட்டுமே உங்களுக்கு ஒதுக்கப்பட்டுள்ளது.')}
      </Note>
    </Screen>
  );
}

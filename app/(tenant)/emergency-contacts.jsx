import React from 'react';
import { Linking, View } from 'react-native';
import { Ambulance, Building2, Flame, Phone, ShieldCheck, Zap } from 'lucide-react-native';
import { brand } from '../../src/config/brand';
import { GroupCard, P, PreviewScreen, Row, SectionTitle, useL } from './_ui';

// Emergency Contacts (extra route, kept). Existing numbers/logic unchanged.
const EMERGENCY_NUMBERS = [
  { label: 'Police', ta: 'காவல்', number: '100', Icon: ShieldCheck },
  { label: 'Fire & Rescue', ta: 'தீயணைப்பு', number: '101', Icon: Flame },
  { label: 'Ambulance', ta: 'ஆம்புலன்ஸ்', number: '108', Icon: Ambulance },
  { label: 'TANGEDCO Electricity', ta: 'மின்சாரம்', number: '1912', Icon: Zap },
];
export default function TenantEmergencyScreen() {
  const { L } = useL();
  return (
    <PreviewScreen title="Emergency Contacts" titleTa="அவசரத் தொடர்புகள்">
      <SectionTitle title={L('Emergency Contacts', 'அவசரத் தொடர்புகள்')} />
      <GroupCard>
        {EMERGENCY_NUMBERS.map(({ label, ta, number, Icon }, i) => (
          <Row key={number} Icon={Icon} iconColor={P.danger} iconBg={P.dangerSoft}
            title={L(label, ta)} subtitle={`${L('Tap to call', 'அழைக்கத் தட்டவும்')} ${number}`}
            right={<View style={{ width: 42, height: 42, borderRadius: 14, backgroundColor: P.dangerSoft, alignItems: 'center', justifyContent: 'center' }}><Phone size={17} color={P.danger} /></View>}
            onPress={() => void Linking.openURL(`tel:${number}`)}
            last={i === EMERGENCY_NUMBERS.length - 1} />
        ))}
      </GroupCard>
      <SectionTitle title={L('Property Office', 'சொத்து அலுவலகம்')} />
      <GroupCard>
        <Row Icon={Building2} title={L('Property Office', 'சொத்து அலுவலகம்')} subtitle={brand.supportPhone}
          right={<View style={{ width: 42, height: 42, borderRadius: 14, backgroundColor: P.lavenderSoft, alignItems: 'center', justifyContent: 'center' }}><Phone size={17} color={P.plum} /></View>}
          onPress={() => void Linking.openURL(`tel:${brand.supportPhone.replace(/\s/g, '')}`)} last />
      </GroupCard>
    </PreviewScreen>
  );
}

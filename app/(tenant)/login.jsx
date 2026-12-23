import React, { useState } from 'react';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Building2, Eye } from 'lucide-react-native';
import { PressableScale } from '../../src/components/motion';
import { AppText } from '../../src/components/ui';
import { Field, P, PlumButton, Seg, useL } from './_ui';

// Login (preview Tenant, role Tenant active). PREVIEW SAMPLE DATA — temporary.

function SheetBrand() {
  const { L } = useL();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 13 }}>
      <View style={{ width: 52, height: 52, borderRadius: 16, backgroundColor: P.plum, alignItems: 'center', justifyContent: 'center' }}>
        <Building2 size={26} color={P.white} />
      </View>
      <View>
        <AppText variant="body" weight="bold" color={P.plumDeep} style={{ fontSize: 18 }}>Manara Properties</AppText>
        <AppText variant="small" color={P.muted}>{L('Homes · Center · Grandeur Gold', 'ஹோம்ஸ் · சென்டர் · கிராண்டியர் கோல்ட்')}</AppText>
      </View>
    </View>
  );
}

export default function TenantLoginScreen() {
  const router = useRouter();
  const { L } = useL();
  const [role, setRole] = useState(2);
  const [mobile, setMobile] = useState('+91 98400 00011');
  const [password, setPassword] = useState('••••••••');
  const [show, setShow] = useState(false);
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: P.bg }} edges={['top', 'bottom']}>
      <View style={{ flex: 1, paddingHorizontal: 24, paddingTop: 30, paddingBottom: 22, gap: 16 }}>
        <SheetBrand />
        <AppText variant="display" weight="bold" color={P.plumDeep} style={{ fontSize: 34, lineHeight: 41, marginTop: 8 }}>
          {L('Welcome back', 'மீண்டும் வரவேற்கிறோம்')}
        </AppText>
        <AppText variant="body" color={P.muted} style={{ fontSize: 15.5 }}>
          {L('Log in to pay rent and get receipts.', 'வாடகை செலுத்தவும் ரசீதுகள் பெறவும் உள்நுழையவும்.')}
        </AppText>
        <Seg items={[L('Admin', 'நிர்வாகி'), L('Manager', 'மேலாளர்'), L('Tenant', 'குடியிருப்பாளர்')]} active={role} onPick={setRole} />
        <View>
          <Field label={L('Mobile number', 'கைபேசி எண்')} value={mobile} onChangeText={setMobile} keyboardType="phone-pad" />
          <Field label={L('Password', 'கடவுச்சொல்')} value={password} onChangeText={setPassword} secureTextEntry={!show} />
        </View>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <AppText variant="body" weight="semibold" color={P.plum}>{L('Forgot password?', 'கடவுச்சொல் மறந்துவிட்டதா?')}</AppText>
          <PressableScale onPress={() => setShow((v) => !v)} accessibilityLabel="Show password">
            <Eye size={21} color={P.faint} />
          </PressableScale>
        </View>
        <PlumButton title={L('Log in', 'உள்நுழையவும்')} onPress={() => router.push('/(tenant)/otp')} />
        <View style={{ flex: 1 }} />
        <AppText variant="body" color={P.muted} style={{ textAlign: 'center' }}>
          {L('New here?', 'புதியவரா?')}{' '}
          <AppText variant="body" weight="bold" color={P.plum}>{L('Create account', 'கணக்கு உருவாக்கவும்')}</AppText>
        </AppText>
      </View>
    </SafeAreaView>
  );
}

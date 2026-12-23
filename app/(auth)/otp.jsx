// Preview screen 5 (Admin): OTP Verification — shield, 4 boxes (4, 8, cursor),
// Resend code in 0:24, Verify & Continue. Wired after existing login:
// credentials were already verified on Login, so Verify enters the role's
// home; any 4-digit code is accepted for now (no OTP backend yet).
// PREVIEW SAMPLE DATA — temporary, replace with real backend data later.
import React, { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ArrowLeft, ShieldCheck } from 'lucide-react-native';
import { useAppStore } from '../../src/store/useAppStore';
import { BigBtn, C, L, T, useTa } from '../(admin)/_preview';

export default function OtpScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const ta = useTa();
  const params = useLocalSearchParams();
  const user = useAppStore((s) => s.user);
  const [code, setCode] = useState('48'); // PREVIEW SAMPLE DATA: boxes 4, 8
  const [secs, setSecs] = useState(24); // PREVIEW SAMPLE DATA: 0:24
  const inputRef = useRef(null);
  useEffect(() => {
    if (secs <= 0) return undefined;
    const t = setInterval(() => setSecs((v) => Math.max(0, v - 1)), 1000);
    return () => clearInterval(t);
  }, [secs]);
  const mobile = params.mobile || '+91 98400 00011';
  const verify = () => {
    const role = user?.role || params.role || 'admin';
    router.replace(role === 'manager' ? '/(manager)' : role === 'tenant' ? '/(tenant)' : '/(admin)');
  };
  return (
    <SafeAreaView style={s.root} edges={['top']}>
      <View style={[s.body, { paddingBottom: Math.max(insets.bottom, 20) + 10 }]}>
        <Pressable onPress={() => router.back()} style={s.back} accessibilityLabel="Back">
          <ArrowLeft size={20} color={C.plumDeep} />
        </Pressable>
        <View style={s.shield}><ShieldCheck size={34} color="#E6C068" /></View>
        <T style={s.head}>{L(ta, 'Verify your\nmobile number', 'உங்கள் கைபேசி எண்ணைச்\nசரிபார்க்கவும்')}</T>
        <T style={s.sub}>{L(ta, 'We sent a 4-digit code to', '4 இலக்கக் குறியீடு அனுப்பப்பட்டது')}{' '}
          <T style={{ fontWeight: '800', color: C.plumDeep }}>{mobile}</T></T>
        <Pressable onPress={() => inputRef.current?.focus()} style={s.boxes}>
          {[0, 1, 2, 3].map((i) => (
            <View key={i} style={[s.box, code[i] && s.boxFill, i === code.length && s.boxCursor]}>
              <T style={s.boxTx}>{code[i] || ''}</T>
            </View>
          ))}
        </Pressable>
        <TextInput ref={inputRef} value={code} autoFocus keyboardType="number-pad" maxLength={4}
          onChangeText={(t) => setCode(t.replace(/\D/g, '').slice(0, 4))} style={s.hidden} />
        <Pressable onPress={() => secs === 0 && setSecs(24)} accessibilityRole="button">
          <T style={s.resend}>{secs > 0
            ? <>{L(ta, 'Resend code in', 'மீண்டும் அனுப்ப')} <T style={{ fontWeight: '800', color: C.plumDeep }}>0:{String(secs).padStart(2, '0')}</T></>
            : L(ta, 'Resend code', 'குறியீட்டை மீண்டும் அனுப்பு')}</T>
        </Pressable>
        <View style={{ flex: 1 }} />
        <BigBtn arrow label={L(ta, 'Verify & Continue', 'சரிபார்த்து தொடரவும்')} onPress={verify} />
        <T style={s.privacy}>{L(ta, 'Your number stays private and secure.', 'உங்கள் எண் பாதுகாப்பாக இருக்கும்.')}</T>
      </View>
    </SafeAreaView>
  );
}
const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: C.bg },
  body: { flex: 1, paddingHorizontal: 24, paddingTop: 14, gap: 16 },
  back: { width: 42, height: 42, borderRadius: 14, backgroundColor: '#fff', borderWidth: 1, borderColor: C.border, alignItems: 'center', justifyContent: 'center' },
  shield: { width: 72, height: 72, borderRadius: 24, backgroundColor: C.plum, alignItems: 'center', justifyContent: 'center', marginTop: 10 },
  head: { fontSize: 30, lineHeight: 37, fontWeight: '800' },
  sub: { fontSize: 14.5, color: C.muted, marginBottom: 10 },
  boxes: { flexDirection: 'row', gap: 12 },
  box: { flex: 1, height: 68, borderRadius: 18, borderWidth: 1.5, borderColor: C.border, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  boxFill: { borderColor: C.plum, backgroundColor: '#F4F2F8' },
  boxCursor: { borderColor: C.gold, borderWidth: 2 },
  boxTx: { fontSize: 26, fontWeight: '800' },
  hidden: { position: 'absolute', opacity: 0, height: 1, width: 1 },
  resend: { textAlign: 'center', fontSize: 13.5, color: C.muted, marginTop: 2 },
  privacy: { textAlign: 'center', fontSize: 13, color: C.muted },
});

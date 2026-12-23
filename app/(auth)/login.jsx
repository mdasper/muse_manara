// Preview screen 4 (Admin): Login — brand, Welcome back, role segment
// Admin/Manager/Tenant, Mobile number +91 98400 00011, Password ••••••••,
// Forgot password?, Log in → OTP, New here? Create account.
// Auth logic intact: Log in validates via existing loginWithCredentials
// (preview mobile maps to the demo account for the chosen role), then goes
// to the OTP screen; OTP Verify enters the app. Wrong password shows error.
// PREVIEW SAMPLE DATA — temporary, replace with real backend data later.
import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Building2, Eye, EyeOff, Lock, Phone } from 'lucide-react-native';
import { useAppStore } from '../../src/store/useAppStore';
import { BigBtn, C, L, Seg, T, useTa } from '../(admin)/_preview';

const DEMO_EMAIL = {
  admin: 'admin@manaraproperties.in',
  manager: 'manager@manaraproperties.in',
  tenant: 'tenant@manaraproperties.in',
};
export default function LoginScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const ta = useTa();
  const loginWithCredentials = useAppStore((s) => s.loginWithCredentials);
  const logout = useAppStore((s) => s.logout);
  const setLastSelectedRole = useAppStore((s) => s.setLastSelectedRole);
  const lockoutUntil = useAppStore((s) => s.lockoutUntil);
  const recordFailedAttempt = useAppStore((s) => s.recordFailedAttempt);
  const resetLockout = useAppStore((s) => s.resetLockout);
  const [roleIdx, setRoleIdx] = useState(0); // Admin, as in preview
  const roles = ['admin', 'manager', 'tenant'];
  const [mobile, setMobile] = useState('+91 98400 00011'); // PREVIEW SAMPLE DATA
  const [password, setPassword] = useState('demo123');
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const handleLogin = async () => {
    if (busy) return;
    if (lockoutUntil && Date.now() < lockoutUntil) {
      setError(L(ta, 'Too many attempts. Try again shortly.', 'முயற்சிகள் அதிகம். சிறிது நேரம் கழித்து முயலவும்.'));
      return;
    }
    setBusy(true); setError('');
    const role = roles[roleIdx];
    // An email typed in the mobile field is used as-is; the preview mobile
    // number maps to that role's existing demo account.
    const identifier = mobile.includes('@') ? mobile.trim() : DEMO_EMAIL[role];
    const res = await loginWithCredentials(identifier, password);
    setBusy(false);
    if (!res.ok || !res.user || res.user.role !== role) {
      if (res.ok) logout();
      recordFailedAttempt();
      setError(L(ta, 'Invalid mobile number or password.', 'தவறான கைபேசி எண் அல்லது கடவுச்சொல்.'));
      return;
    }
    resetLockout();
    setLastSelectedRole(role);
    router.push({ pathname: '/(auth)/otp', params: { mobile, role } });
  };

  return (
    <SafeAreaView style={s.root} edges={['top']}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={[s.body, { paddingBottom: Math.max(insets.bottom, 20) + 10 }]}
          keyboardShouldPersistTaps="handled">
          <View style={s.brandRow}>
            <View style={s.logo}><Building2 size={22} color="#E6C068" /></View>
            <View>
              <T style={s.brand}>Manara Properties</T>
              <T style={s.brandSub}>{L(ta, 'Homes · Center · Grandeur Gold', 'ஹோம்ஸ் · சென்டர் · கிராண்டியர் கோல்ட்')}</T>
            </View>
          </View>
          <T style={s.head}>{L(ta, 'Welcome back', 'மீண்டும் வரவேற்கிறோம்')}</T>
          <T style={s.sub}>{roleIdx === 2
            ? L(ta, 'Log in to pay rent and get receipts.', 'வாடகை செலுத்தவும் ரசீதுகள் பெறவும் உள்நுழையவும்.')
            : roleIdx === 1
              ? L(ta, 'Log in to manage Manara Homes.', 'மனாரா ஹோம்ஸை நிர்வகிக்க உள்நுழையவும்.')
              : L(ta, 'Log in to manage your three properties.', 'உங்கள் மூன்று சொத்துகளையும் நிர்வகிக்க உள்நுழையவும்.')}</T>
          <Seg active={roleIdx} onSelect={setRoleIdx}
            data={ta ? ['நிர்வாகி', 'மேலாளர்', 'குடியிருப்பாளர்'] : ['Admin', 'Manager', 'Tenant']} />
          <View style={{ gap: 7 }}>
            <T style={s.label}>{L(ta, 'Mobile number', 'கைபேசி எண்')}</T>
            <View style={[s.inputRow, s.focus]}>
              <Phone size={19} color={C.muted} />
              <TextInput value={mobile} onChangeText={setMobile} keyboardType="phone-pad" style={s.input} />
            </View>
          </View>
          <View style={{ gap: 7 }}>
            <T style={s.label}>{L(ta, 'Password', 'கடவுச்சொல்')}</T>
            <View style={s.inputRow}>
              <Lock size={19} color={C.muted} />
              <TextInput value={password} onChangeText={setPassword} secureTextEntry={!showPw} style={s.input} />
              <Pressable onPress={() => setShowPw(!showPw)} accessibilityLabel="Show password">
                {showPw ? <EyeOff size={19} color={C.faint} /> : <Eye size={19} color={C.faint} />}
              </Pressable>
            </View>
          </View>
          {error ? <T style={s.error}>{error}</T> : null}
          <Pressable accessibilityRole="button">
            <T style={s.forgot}>{L(ta, 'Forgot password?', 'கடவுச்சொல் மறந்துவிட்டதா?')}</T>
          </Pressable>
          <BigBtn label={busy ? '…' : L(ta, 'Log in', 'உள்நுழையவும்')} onPress={handleLogin} />
          <View style={{ flex: 1, minHeight: 30 }} />
          <View style={s.linkRow}>
            <T style={s.link}>{L(ta, 'New here?', 'புதியவரா?')} </T>
            <T style={[s.link, { fontWeight: '800', color: C.plum }]}>{L(ta, 'Create account', 'கணக்கு உருவாக்கவும்')}</T>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#fff' },
  body: { flexGrow: 1, paddingHorizontal: 24, paddingTop: 26, gap: 16 },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  logo: { width: 46, height: 46, borderRadius: 14, backgroundColor: C.plum, alignItems: 'center', justifyContent: 'center' },
  brand: { fontSize: 17, fontWeight: '800' },
  brandSub: { fontSize: 12.5, color: C.muted, marginTop: 1 },
  head: { fontSize: 29, fontWeight: '800', marginTop: 8 },
  sub: { fontSize: 14.5, color: C.muted, marginTop: -8 },
  label: { fontSize: 13, fontWeight: '700', color: C.plum },
  inputRow: { flexDirection: 'row', alignItems: 'center', gap: 10, borderWidth: 1.5, borderColor: C.border, borderRadius: 16, paddingHorizontal: 14, minHeight: 56, backgroundColor: '#fff' },
  focus: { borderColor: C.plum },
  input: { flex: 1, fontSize: 15.5, color: C.plumDeep, paddingVertical: 12 },
  error: { color: C.red, fontSize: 13.5, fontWeight: '600' },
  forgot: { textAlign: 'right', fontSize: 13.5, fontWeight: '700', color: C.plum },
  linkRow: { flexDirection: 'row', justifyContent: 'center' },
  link: { fontSize: 14, color: C.muted },
});

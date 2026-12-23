// Preview screen 1 (Admin): Welcome — photo hero, brand sheet, Get Started.
// PREVIEW SAMPLE DATA — temporary, replace with real backend data later.
import React from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Building2 } from 'lucide-react-native';
import { useAppStore } from '../../src/store/useAppStore';
import { BigBtn, C, IMG, L, T, useTa } from '../(admin)/_preview';

export default function WelcomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const ta = useTa();
  const setHasSeenWelcome = useAppStore((s) => s.setHasSeenWelcome);
  const start = () => { setHasSeenWelcome(true); router.replace('/(auth)/onboarding'); };
  const login = () => { setHasSeenWelcome(true); router.replace('/(auth)/login'); };
  return (
    <View style={s.root}>
      <View style={s.hero}>
        <Image source={IMG.grandeur} style={s.heroPhoto} resizeMode="cover"
          accessibilityLabel="Grandeur Gold tower and pool at sunset" />
      </View>
      <View style={[s.sheet, { paddingBottom: Math.max(insets.bottom, 20) + 10 }]}>
        <View style={s.brandRow}>
          <View style={s.logo}><Building2 size={22} color="#E6C068" /></View>
          <View>
            <T style={s.brand}>Manara Properties</T>
            <T style={s.brandSub}>{L(ta, 'Homes · Center · Grandeur Gold', 'ஹோம்ஸ் · சென்டர் · கிராண்டியர் கோல்ட்')}</T>
          </View>
        </View>
        <T style={s.head}>{L(ta, 'Your properties,\nbeautifully managed', 'உங்கள் சொத்துகள்,\nஅழகாக நிர்வகிக்கப்படும்')}</T>
        <T style={s.sub}>{L(ta,
          'Rent, tenants, agreements and maintenance for Manara Homes, Manara Center and Grandeur Gold.',
          'மனாரா ஹோம்ஸ், மனாரா சென்டர், கிராண்டியர் கோல்டின் வாடகை, குடியிருப்பாளர்கள், ஒப்பந்தங்கள், பராமரிப்பு.')}</T>
        <View style={{ flex: 1 }} />
        <BigBtn arrow label={L(ta, 'Get Started', 'தொடங்குங்கள்')} onPress={start} />
        <Pressable onPress={login} style={s.linkRow} accessibilityRole="button">
          <T style={s.link}>{L(ta, 'Already have an account?', 'ஏற்கனவே கணக்கு உள்ளதா?')} </T>
          <T style={[s.link, { fontWeight: '800', color: C.plum }]}>{L(ta, 'Log in', 'உள்நுழையவும்')}</T>
        </Pressable>
      </View>
    </View>
  );
}
const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#fff' },
  hero: { flex: 1.05, backgroundColor: C.plum, position: 'relative', overflow: 'hidden' },
  heroPhoto: { position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' },
  sheet: { flex: 1, position: 'relative', zIndex: 1, backgroundColor: '#fff', borderTopLeftRadius: 28, borderTopRightRadius: 28, marginTop: -26, paddingHorizontal: 24, paddingTop: 22, gap: 14 },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  logo: { width: 46, height: 46, borderRadius: 14, backgroundColor: C.plum, alignItems: 'center', justifyContent: 'center' },
  brand: { fontSize: 17, fontWeight: '800' },
  brandSub: { fontSize: 12.5, color: C.muted, marginTop: 1 },
  head: { fontSize: 29, lineHeight: 36, fontWeight: '800' },
  sub: { fontSize: 14.5, lineHeight: 22, color: C.muted },
  linkRow: { flexDirection: 'row', justifyContent: 'center', paddingTop: 4 },
  link: { fontSize: 14, color: C.muted },
});

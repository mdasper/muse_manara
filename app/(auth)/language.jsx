// Preview screen 3 (Admin): Choose Language — English / தமிழ் cards.
// PREVIEW SAMPLE DATA — temporary, replace with real backend data later.
import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Check, Globe } from 'lucide-react-native';
import { useAppStore } from '../../src/store/useAppStore';
import { BigBtn, C, L, T, useTa } from '../(admin)/_preview';

export default function LanguageScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const ta = useTa();
  const setLanguage = useAppStore((s) => s.setLanguage);
  const cards = [
    { code: 'en', glyph: 'A', title: 'English', sub: 'Continue in English' },
    { code: 'ta', glyph: 'அ', title: 'தமிழ்', sub: 'தமிழில் தொடரவும்' },
  ];
  return (
    <SafeAreaView style={s.root} edges={['top']}>
      <View style={[s.body, { paddingBottom: Math.max(insets.bottom, 20) + 10 }]}>
        <View style={s.logo}><Globe size={30} color="#E6C068" /></View>
        <T style={s.head}>{L(ta, 'Choose your\nlanguage', 'உங்கள் மொழியைத்\nதேர்ந்தெடுங்கள்')}</T>
        <T style={s.sub}>{L(ta,
          'You can change this anytime from the drawer or settings.',
          'டிராயர் அல்லது அமைப்புகளில் எப்போது வேண்டுமானாலும் மாற்றலாம்.')}</T>
        {cards.map((c) => {
          const on = (ta ? 'ta' : 'en') === c.code;
          return (
            <Pressable key={c.code} onPress={() => setLanguage(c.code)}
              style={[s.card, on && s.cardOn]} accessibilityRole="button">
              <View style={[s.glyph, on && { backgroundColor: C.plum }]}>
                <T style={[s.glyphTx, on && { color: '#fff' }]}>{c.glyph}</T>
              </View>
              <View style={{ flex: 1 }}>
                <T style={s.cardTitle}>{c.title}</T>
                <T style={s.cardSub}>{c.sub}</T>
              </View>
              {on ? <View style={s.tick}><Check size={15} color="#fff" strokeWidth={3} /></View> : null}
            </Pressable>
          );
        })}
        <View style={{ flex: 1 }} />
        <BigBtn arrow label={L(ta, 'Continue', 'தொடரவும்')} onPress={() => router.replace('/(auth)/login')} />
      </View>
    </SafeAreaView>
  );
}
const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: C.bg },
  body: { flex: 1, paddingHorizontal: 24, paddingTop: 34, gap: 16 },
  logo: { width: 64, height: 64, borderRadius: 20, backgroundColor: C.plum, alignItems: 'center', justifyContent: 'center' },
  head: { fontSize: 30, lineHeight: 37, fontWeight: '800' },
  sub: { fontSize: 14.5, lineHeight: 22, color: C.muted, marginBottom: 8 },
  card: { flexDirection: 'row', alignItems: 'center', gap: 14, backgroundColor: '#fff', borderWidth: 1.5, borderColor: C.border, borderRadius: 20, padding: 16 },
  cardOn: { borderColor: C.plum, backgroundColor: '#F4F2F8' },
  glyph: { width: 50, height: 50, borderRadius: 16, backgroundColor: C.lav, alignItems: 'center', justifyContent: 'center' },
  glyphTx: { fontSize: 21, fontWeight: '800', color: C.plum },
  cardTitle: { fontSize: 17, fontWeight: '800' },
  cardSub: { fontSize: 13, color: C.muted, marginTop: 2 },
  tick: { width: 26, height: 26, borderRadius: 13, backgroundColor: C.plum, alignItems: 'center', justifyContent: 'center' },
});

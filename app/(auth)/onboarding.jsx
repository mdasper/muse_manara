// Preview screen 2 (Admin): Get Started — 3 ONBOARD slides, Skip, progress
// segments, Next / Choose language. PREVIEW SAMPLE DATA — temporary.
import React, { useState } from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useAppStore } from '../../src/store/useAppStore';
import { BigBtn, C, IMG, L, T, useTa } from '../(admin)/_preview';

// PREVIEW SAMPLE DATA — temporary (ONBOARD from preview-script.js)
const SLIDES = [
  { img: IMG.interior, en: 'Collect rent,\nwithout the chase', ta: 'வாடகை வசூல்,\nஅலைச்சல் இல்லாமல்',
    enBody: 'Reminders go out automatically, receipts are generated the moment payment is recorded.',
    taBody: 'நினைவூட்டல்கள் தானாகச் செல்லும், பணம் பதிவானதும் ரசீது தயாராகும்.' },
  { img: IMG.homes, en: 'Every unit,\none clear view', ta: 'ஒவ்வொரு அலகும்,\nஒரே தெளிவான பார்வை',
    enBody: 'Occupied, vacant, due — see all 40 units across your three properties at a glance.',
    taBody: 'நிரம்பியது, காலி, நிலுவை — 40 அலகுகளையும் ஒரே பார்வையில் காணுங்கள்.' },
  { img: IMG.grandeur, en: 'Tamil or English,\nyour choice', ta: 'தமிழ் அல்லது ஆங்கிலம்,\nஉங்கள் விருப்பம்',
    enBody: 'Switch language anytime from the drawer — the whole app changes instantly.',
    taBody: 'டிராயரிலிருந்து எப்போதும் மொழியை மாற்றலாம் — முழு செயலியும் உடனே மாறும்.' },
];
export default function OnboardingScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const ta = useTa();
  const [page, setPage] = useState(0);
  const setHasSeenOnboarding = useAppStore((s) => s.setHasSeenOnboarding);
  const finish = () => { setHasSeenOnboarding(true); router.replace('/(auth)/language'); };
  const next = () => (page < 2 ? setPage(page + 1) : finish());
  const slide = SLIDES[page];
  return (
    <View style={s.root}>
      <View style={s.imgWrap}>
        <Image source={slide.img} style={s.imgPhoto} resizeMode="cover" />
        <SafeAreaView edges={['top']} style={s.skipWrap}>
          <Pressable onPress={finish} style={s.skip} accessibilityRole="button">
            <T style={s.skipTx}>{L(ta, 'Skip', 'தவிர்')}</T>
          </Pressable>
        </SafeAreaView>
      </View>
      <View style={[s.body, { paddingBottom: Math.max(insets.bottom, 20) + 10 }]}>
        <T style={s.head}>{ta ? slide.ta : slide.en}</T>
        <T style={s.sub}>{ta ? slide.taBody : slide.enBody}</T>
        <View style={s.prog}>
          {SLIDES.map((_, i) => <View key={i} style={[s.seg, i <= page && s.segOn]} />)}
        </View>
        <View style={{ flex: 1 }} />
        <BigBtn arrow onPress={next}
          label={page === 2 ? L(ta, 'Choose language', 'மொழியைத் தேர்ந்தெடு') : L(ta, 'Next', 'அடுத்து')} />
      </View>
    </View>
  );
}
const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#fff' },
  imgWrap: { flex: 1.05, backgroundColor: C.plum, position: 'relative', overflow: 'hidden' },
  imgPhoto: { position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' },
  skipWrap: { alignItems: 'flex-end', paddingHorizontal: 18, paddingTop: 8 },
  skip: { backgroundColor: 'rgba(255,255,255,.92)', borderRadius: 999, paddingHorizontal: 16, paddingVertical: 8 },
  skipTx: { fontWeight: '800', color: C.plum, fontSize: 13.5 },
  body: { flex: 1, position: 'relative', zIndex: 1, backgroundColor: '#fff', paddingHorizontal: 24, paddingTop: 24, gap: 14 },
  head: { fontSize: 29, lineHeight: 36, fontWeight: '800' },
  sub: { fontSize: 14.5, lineHeight: 22, color: C.muted },
  prog: { flexDirection: 'row', gap: 7, marginTop: 6 },
  seg: { flex: 1, height: 5, borderRadius: 3, backgroundColor: C.lav },
  segOn: { backgroundColor: C.plum },
});

import React, { useEffect } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import Svg, { Path } from 'react-native-svg';
import Animated, { FadeIn, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { useTranslation } from 'react-i18next';
import { durations } from '../../src/theme';
import { useBootstrap } from '../../src/hooks/useBootstrap';
import { AppText } from '../../src/components/ui';
import { haptics } from '../../src/utils/haptics';

// Clean plum splash: white logo square, brand wordmark, tagline, quiet
// progress line. Bootstrap timing/navigation unchanged; no glow or orbs.
export default function SplashScreen() {
  const router = useRouter();
  const { t } = useTranslation();
  const { isReady, targetRoute } = useBootstrap();
  const screenOpacity = useSharedValue(1);
  const progress = useSharedValue(0);

  const navigateNext = () => { router.replace(targetRoute); };

  useEffect(() => {
    progress.value = withTiming(1, { duration: 2200 });
    const tapTimer = setTimeout(() => haptics.tap(), 850);
    return () => clearTimeout(tapTimer);
  }, [progress]);

  useEffect(() => {
    if (!isReady) return undefined;
    const timer = setTimeout(() => {
      screenOpacity.value = withTiming(0, { duration: durations.standard });
      setTimeout(navigateNext, 220);
    }, 2500);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isReady]);

  const containerFade = useAnimatedStyle(() => ({ opacity: screenOpacity.value }));
  const progressStyle = useAnimatedStyle(() => ({ width: `${Math.round(progress.value * 100)}%` }));

  return (
    <Pressable style={{ flex: 1 }} onPress={navigateNext} accessibilityLabel="Continue">
      <Animated.View style={[styles.root, containerFade]}>
        <View style={styles.center}>
          <View style={styles.logoBox}>
            <Svg width={48} height={48} viewBox="0 0 48 48">
              <Path
                d="M8 24L24 10l16 14v16H8V24z"
                fill="none"
                stroke="#352F44"
                strokeWidth={3.5}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <Path d="M20 40v-9h8v9" fill="none" stroke="#C8A24A" strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" />
            </Svg>
          </View>

          <Animated.View entering={FadeIn.duration(durations.standard)}>
            <AppText variant="display" color="#FFFFFF" style={styles.brandText}>
              Manara Properties
            </AppText>
            <AppText variant="body" color="#DBD8E3" style={styles.tagline}>
              {t('common.tagline')}
            </AppText>
          </Animated.View>
        </View>

        <View style={styles.progressTrack}>
          <Animated.View style={[styles.progressFill, progressStyle]} />
        </View>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#2A2438',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  center: { alignItems: 'center' },
  logoBox: {
    width: 88, height: 88, borderRadius: 24,
    backgroundColor: '#FFFFFF',
    alignItems: 'center', justifyContent: 'center',
    marginBottom: 24,
  },
  brandText: { fontSize: 27, lineHeight: 34, letterSpacing: 1.5, textAlign: 'center' },
  tagline: { marginTop: 8, textAlign: 'center' },
  progressTrack: {
    position: 'absolute',
    bottom: 56,
    width: 120,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(219,216,227,0.25)',
    overflow: 'hidden',
  },
  progressFill: { height: 4, borderRadius: 2, backgroundColor: '#C8A24A' },
});

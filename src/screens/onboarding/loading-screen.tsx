import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import {
  Animated,
  Easing,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors } from '@/theme/colors';
import { fonts } from '@/theme/typography';

const LOAD_DURATION_MS = 7_000;
const UPDATE_INTERVAL_MS = 50;

const analysisMessages = [
  'Reading your connected sources…',
  'Finding patterns across your data…',
  'Building your personal direction…',
  'Finishing your vala profile…',
] as const;

export function LoadingScreen() {
  const safeAreaInsets = useSafeAreaInsets();
  const { replace } = useRouter();
  const { height } = useWindowDimensions();
  const compact = height < 760;
  const [progress] = useState(() => new Animated.Value(0));
  const [elapsedMs, setElapsedMs] = useState(0);

  const percentage = Math.min(100, Math.round((elapsedMs / LOAD_DURATION_MS) * 100));
  const messageIndex = Math.min(Math.floor(elapsedMs / 2_000), analysisMessages.length - 1);
  const isComplete = elapsedMs >= LOAD_DURATION_MS;

  useEffect(() => {
    const startedAt = Date.now();

    progress.setValue(0);

    const animation = Animated.timing(progress, {
      duration: LOAD_DURATION_MS,
      easing: Easing.linear,
      toValue: 1,
      useNativeDriver: true,
    });

    animation.start();

    const interval = setInterval(() => {
      const nextElapsedMs = Math.min(Date.now() - startedAt, LOAD_DURATION_MS);

      setElapsedMs(nextElapsedMs);

      if (nextElapsedMs === LOAD_DURATION_MS) {
        clearInterval(interval);
      }
    }, UPDATE_INTERVAL_MS);

    return () => {
      clearInterval(interval);
      animation.stop();
    };
  }, [progress]);

  function handleContinue() {
    replace('/onboarding/score');
  }

  return (
    <View
      style={[
        styles.screen,
        {
          paddingTop: safeAreaInsets.top + (compact ? 4 : 10),
          paddingBottom: Math.max(safeAreaInsets.bottom, compact ? 8 : 14),
        },
      ]}
    >
      <StatusBar style="dark" />

      <View style={styles.header}>
        <View style={styles.headerSide} />
        <Text style={styles.headerTitle}>vala</Text>
        <Text style={styles.headerStep}>2 / 2</Text>
      </View>

      <View
        accessibilityLabel={`${percentage} percent. ${analysisMessages[messageIndex]}`}
        accessibilityRole="progressbar"
        accessibilityValue={{ max: 100, min: 0, now: percentage }}
        style={[styles.loadingContent, compact && styles.loadingContentCompact]}
      >
        <Text style={[styles.stepLabel, compact && styles.stepLabelCompact]}>STEP 2 OF 2</Text>

        <Text style={[styles.percentage, compact && styles.percentageCompact]}>{percentage}%</Text>

        <Text style={[styles.title, compact && styles.titleCompact]}>
          We’re finding your direction
        </Text>

        <View style={[styles.progressTrack, compact && styles.progressTrackCompact]}>
          <Animated.View
            style={[
              styles.progressFill,
              {
                transform: [{ scaleX: progress }],
              },
            ]}
          />
        </View>

        <View style={styles.messageFrame}>
          <Text style={[styles.message, compact && styles.messageCompact]}>
            {analysisMessages[messageIndex]}
          </Text>
        </View>
      </View>

      <View style={[styles.footer, compact && styles.footerCompact]}>
        <Text style={[styles.footerText, compact && styles.footerTextCompact]}>
          Your data stays private while vala brings it together.
        </Text>

        <Pressable
          accessibilityRole="button"
          accessibilityState={{ disabled: !isComplete }}
          disabled={!isComplete}
          onPress={handleContinue}
          style={({ pressed }) => [
            styles.continueButton,
            compact && styles.continueButtonCompact,
            !isComplete && styles.continueButtonDisabled,
            pressed && styles.pressed,
          ]}
        >
          <Text
            style={[
              styles.continueButtonLabel,
              !isComplete && styles.continueButtonLabelDisabled,
            ]}
          >
            {isComplete ? 'Continue' : 'Analyzing…'}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: 22,
  },
  header: {
    minHeight: 30,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerSide: {
    width: 44,
  },
  headerTitle: {
    color: colors.text,
    fontFamily: fonts.heading,
    fontSize: 24,
  },
  headerStep: {
    width: 44,
    color: colors.text,
    fontFamily: fonts.bodySemibold,
    fontSize: 13,
    textAlign: 'right',
  },
  loadingContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 28,
  },
  loadingContentCompact: {
    paddingBottom: 14,
  },
  stepLabel: {
    marginBottom: 18,
    color: colors.primary,
    fontFamily: fonts.bodyBold,
    fontSize: 13,
    letterSpacing: 2.2,
  },
  stepLabelCompact: {
    marginBottom: 12,
    fontSize: 11,
  },
  percentage: {
    color: colors.text,
    fontFamily: fonts.heading,
    fontSize: 92,
    lineHeight: 102,
    letterSpacing: -2.5,
    fontVariant: ['tabular-nums'],
  },
  percentageCompact: {
    fontSize: 76,
    lineHeight: 84,
  },
  title: {
    maxWidth: 335,
    marginTop: 4,
    color: colors.text,
    fontFamily: fonts.heading,
    fontSize: 36,
    lineHeight: 41,
    letterSpacing: -0.4,
    textAlign: 'center',
  },
  titleCompact: {
    fontSize: 31,
    lineHeight: 35,
  },
  progressTrack: {
    width: '100%',
    height: 8,
    marginTop: 34,
    overflow: 'hidden',
    borderRadius: 999,
    backgroundColor: 'rgba(23, 20, 17, 0.10)',
  },
  progressTrackCompact: {
    marginTop: 26,
  },
  progressFill: {
    width: '100%',
    height: '100%',
    borderRadius: 999,
    backgroundColor: colors.primary,
    transformOrigin: 'left center',
  },
  messageFrame: {
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 18,
  },
  message: {
    color: colors.text,
    fontFamily: fonts.bodyMedium,
    fontSize: 16,
    lineHeight: 22,
    textAlign: 'center',
    opacity: 0.7,
  },
  messageCompact: {
    fontSize: 14,
    lineHeight: 20,
  },
  footer: {
    gap: 12,
  },
  footerCompact: {
    gap: 7,
  },
  footerText: {
    alignSelf: 'center',
    maxWidth: 320,
    color: colors.text,
    fontFamily: fonts.body,
    fontSize: 13,
    lineHeight: 19,
    textAlign: 'center',
    opacity: 0.5,
  },
  footerTextCompact: {
    fontSize: 11,
    lineHeight: 16,
  },
  continueButton: {
    minHeight: 58,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    paddingHorizontal: 20,
    borderRadius: 20,
    borderCurve: 'continuous',
  },
  continueButtonCompact: {
    minHeight: 48,
    borderRadius: 16,
  },
  continueButtonDisabled: {
    backgroundColor: 'rgba(23, 20, 17, 0.10)',
  },
  continueButtonLabel: {
    color: colors.surface,
    fontFamily: fonts.bodySemibold,
    fontSize: 16,
  },
  continueButtonLabelDisabled: {
    color: colors.text,
    opacity: 0.34,
  },
  pressed: {
    opacity: 0.72,
  },
});

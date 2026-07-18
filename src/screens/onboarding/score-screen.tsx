import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors } from '@/theme/colors';
import { fonts } from '@/theme/typography';

export function ScoreScreen() {
  const safeAreaInsets = useSafeAreaInsets();
  const { replace } = useRouter();
  const { height } = useWindowDimensions();
  const compact = height < 760;

  function handleExplore() {
    replace('/data');
  }

  return (
    <View
      style={[
        styles.screen,
        {
          paddingTop: safeAreaInsets.top + (compact ? 6 : 12),
          paddingBottom: Math.max(safeAreaInsets.bottom, compact ? 10 : 16),
        },
      ]}
    >
      <StatusBar style="light" />

      <Text style={[styles.brand, compact && styles.brandCompact]}>vala</Text>

      <View style={[styles.content, compact && styles.contentCompact]}>
        <View style={[styles.scoreRing, compact && styles.scoreRingCompact]}>
          <View style={[styles.scoreArc, compact && styles.scoreArcCompact]} />
          <Text style={[styles.score, compact && styles.scoreCompact]}>86</Text>
          <Text style={[styles.scoreLabel, compact && styles.scoreLabelCompact]}>
            Energy optimization score
          </Text>
          <Text style={[styles.scoreCaption, compact && styles.scoreCaptionCompact]}>
            out of 100
          </Text>
        </View>

        <View style={[styles.copy, compact && styles.copyCompact]}>
          <Text style={[styles.title, compact && styles.titleCompact]}>
            Your signals are starting to align
          </Text>
          <Text style={[styles.description, compact && styles.descriptionCompact]}>
            Recovery and consistency are having the biggest impact on your direction.
          </Text>
        </View>
      </View>

      <Pressable
        accessibilityRole="button"
        onPress={handleExplore}
        style={({ pressed }) => [
          styles.button,
          compact && styles.buttonCompact,
          pressed && styles.pressed,
        ]}
      >
        <Text style={styles.buttonLabel}>Explore further</Text>
        <Text style={styles.buttonArrow}>→</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: colors.primary,
    paddingHorizontal: 24,
  },
  brand: {
    color: colors.surface,
    fontFamily: fonts.heading,
    fontSize: 30,
    lineHeight: 36,
  },
  brandCompact: {
    fontSize: 26,
    lineHeight: 31,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 54,
    paddingBottom: 10,
  },
  contentCompact: {
    gap: 26,
    paddingBottom: 4,
  },
  scoreRing: {
    width: 270,
    height: 270,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 999,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    boxShadow: '0 18px 44px rgba(91, 35, 0, 0.18)',
  },
  scoreRingCompact: {
    width: 210,
    height: 210,
  },
  scoreArc: {
    position: 'absolute',
    inset: 0,
    borderWidth: 5,
    borderColor: 'rgba(255, 255, 255, 0.88)',
    borderTopColor: 'transparent',
    borderRadius: 999,
    transform: [{ rotate: '32deg' }],
  },
  scoreArcCompact: {
    borderWidth: 4,
  },
  score: {
    color: colors.surface,
    fontFamily: fonts.heading,
    fontSize: 96,
    lineHeight: 102,
    letterSpacing: -2,
    fontVariant: ['tabular-nums'],
  },
  scoreCompact: {
    fontSize: 76,
    lineHeight: 80,
  },
  scoreLabel: {
    color: colors.surface,
    fontFamily: fonts.bodySemibold,
    fontSize: 17,
    lineHeight: 23,
  },
  scoreLabelCompact: {
    fontSize: 14,
    lineHeight: 19,
  },
  scoreCaption: {
    paddingTop: 5,
    color: colors.surface,
    fontFamily: fonts.body,
    fontSize: 14,
    lineHeight: 20,
    opacity: 0.72,
  },
  scoreCaptionCompact: {
    paddingTop: 2,
    fontSize: 12,
    lineHeight: 16,
  },
  copy: {
    alignItems: 'center',
    gap: 16,
  },
  copyCompact: {
    gap: 10,
  },
  title: {
    maxWidth: 350,
    color: colors.surface,
    fontFamily: fonts.heading,
    fontSize: 36,
    lineHeight: 40,
    letterSpacing: -0.35,
    textAlign: 'center',
  },
  titleCompact: {
    maxWidth: 320,
    fontSize: 29,
    lineHeight: 33,
  },
  description: {
    maxWidth: 345,
    color: colors.surface,
    fontFamily: fonts.bodyMedium,
    fontSize: 16,
    lineHeight: 24,
    textAlign: 'center',
    opacity: 0.78,
  },
  descriptionCompact: {
    maxWidth: 320,
    fontSize: 13,
    lineHeight: 19,
  },
  button: {
    width: '100%',
    minHeight: 60,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
    paddingHorizontal: 24,
    gap: 14,
    borderRadius: 20,
    borderCurve: 'continuous',
    boxShadow: '0 14px 32px rgba(91, 35, 0, 0.22)',
  },
  buttonCompact: {
    minHeight: 50,
    borderRadius: 16,
  },
  buttonLabel: {
    color: colors.text,
    fontFamily: fonts.bodySemibold,
    fontSize: 16,
  },
  buttonArrow: {
    color: colors.text,
    fontFamily: fonts.bodyMedium,
    fontSize: 24,
    lineHeight: 26,
  },
  pressed: {
    opacity: 0.76,
  },
});

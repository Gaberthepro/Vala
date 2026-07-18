import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors } from '@/theme/colors';
import { fonts } from '@/theme/typography';

const welcomeBackground = require('@/assets/images/onboarding/welcome-background.jpg');

export function WelcomeScreen() {
  const safeAreaInsets = useSafeAreaInsets();
  const { push } = useRouter();

  function handleStart() {
    push('/onboarding/connect');
  }

  return (
    <View style={styles.screen}>
      <Image
        cachePolicy="memory-disk"
        contentFit="cover"
        contentPosition="center"
        priority="high"
        source={welcomeBackground}
        style={[StyleSheet.absoluteFill, styles.backgroundImage]}
      />
      <View style={styles.imageTone} />
      <View style={styles.imageFade} />

      <StatusBar style="light" />

      <View
        style={[
          styles.content,
          {
            paddingTop: safeAreaInsets.top + 24,
            paddingBottom: Math.max(safeAreaInsets.bottom, 18),
          },
        ]}
      >
        <View style={styles.copy}>
          <Text style={styles.title}>vala</Text>
          <Text style={styles.subtitle}>Move from data to direction</Text>
        </View>

        <Pressable
          accessibilityRole="button"
          onPress={handleStart}
          style={({ pressed }) => [styles.button, pressed && styles.pressed]}
        >
          <Text style={styles.buttonLabel}>Start</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.text,
  },
  backgroundImage: {
    transform: [{ scale: 1.08 }],
  },
  imageTone: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(23, 20, 17, 0.2)',
  },
  imageFade: {
    ...StyleSheet.absoluteFill,
    experimental_backgroundImage:
      'linear-gradient(to bottom, rgba(23, 20, 17, 0.02) 0%, rgba(23, 20, 17, 0.12) 38%, rgba(23, 20, 17, 0.9) 100%)',
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    gap: 40,
  },
  copy: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 14,
  },
  title: {
    color: colors.surface,
    fontFamily: fonts.heading,
    fontSize: 84,
    lineHeight: 88,
    letterSpacing: -1,
    textAlign: 'center',
  },
  subtitle: {
    color: colors.surface,
    fontFamily: fonts.bodySemibold,
    fontSize: 16,
    lineHeight: 22,
    letterSpacing: 0.3,
    textAlign: 'center',
  },
  button: {
    minHeight: 60,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    paddingHorizontal: 24,
    borderRadius: 20,
    borderCurve: 'continuous',
    boxShadow: '0 14px 32px rgba(0, 0, 0, 0.28)',
  },
  buttonLabel: {
    color: colors.surface,
    fontFamily: fonts.bodySemibold,
    fontSize: 17,
  },
  pressed: {
    opacity: 0.76,
  },
});

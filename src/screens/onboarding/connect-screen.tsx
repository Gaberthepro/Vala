import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors } from '@/theme/colors';
import { fonts } from '@/theme/typography';

const services = [
  {
    id: 'whoop',
    initial: 'W',
    name: 'WHOOP',
    description: 'The state you wake in.',
  },
  {
    id: 'strava',
    initial: 'S',
    name: 'Strava',
    description: 'The work you put in.',
  },
  {
    id: 'myfitnesspal',
    initial: 'M',
    name: 'MyFitnessPal',
    description: 'The fuel you run on.',
  },
] as const;

type ServiceId = (typeof services)[number]['id'];

type ServiceCardProps = {
  compact: boolean;
  connected: boolean;
  description: string;
  id: ServiceId;
  initial: string;
  name: string;
  onToggle: (id: ServiceId) => void;
};

function ServiceCard({
  compact,
  connected,
  description,
  id,
  initial,
  name,
  onToggle,
}: ServiceCardProps) {
  function handlePress() {
    onToggle(id);
  }

  return (
    <View style={[styles.serviceCard, compact && styles.serviceCardCompact]}>
      <View style={[styles.serviceIcon, compact && styles.serviceIconCompact]}>
        <Text style={[styles.serviceInitial, compact && styles.serviceInitialCompact]}>{initial}</Text>
      </View>

      <View style={styles.serviceCopy}>
        <Text numberOfLines={1} style={[styles.serviceName, compact && styles.serviceNameCompact]}>
          {name}
        </Text>
        <Text numberOfLines={1} style={[styles.serviceDescription, compact && styles.bodyCompact]}>
          {description}
        </Text>
      </View>

      <Pressable
        accessibilityRole="button"
        accessibilityState={{ selected: connected }}
        onPress={handlePress}
        style={({ pressed }) => [
          styles.connectButton,
          compact && styles.connectButtonCompact,
          connected && styles.connectButtonConnected,
          pressed && styles.pressed,
        ]}
      >
        <Text style={[styles.connectButtonLabel, connected && styles.connectButtonLabelConnected]}>
          {connected ? 'Connected' : 'Connect'}
        </Text>
      </Pressable>
    </View>
  );
}

export function ConnectScreen() {
  const safeAreaInsets = useSafeAreaInsets();
  const { push } = useRouter();
  const { height } = useWindowDimensions();
  const compact = height < 760;
  const [connectedServices, setConnectedServices] = useState<ServiceId[]>([]);
  const canContinue = connectedServices.length > 0;

  function toggleService(id: ServiceId) {
    setConnectedServices((current) =>
      current.includes(id) ? current.filter((serviceId) => serviceId !== id) : [...current, id],
    );
  }

  function handleContinue() {
    push('/onboarding/loading');
  }

  return (
    <View
      style={[
        styles.screen,
        compact && styles.screenCompact,
        {
          paddingTop: safeAreaInsets.top + (compact ? 4 : 10),
          paddingBottom: Math.max(safeAreaInsets.bottom, compact ? 8 : 14),
        },
      ]}
    >
      <StatusBar style="dark" />

      <View style={[styles.header, compact && styles.headerCompact]}>
        <View style={styles.headerSide} />
        <Text style={styles.headerTitle}>vala</Text>
        <Text style={styles.headerStep}>1 / 2</Text>
      </View>

      <View style={[styles.main, compact && styles.mainCompact]}>
        <Text style={[styles.stepLabel, compact && styles.stepLabelCompact]}>STEP 1 OF 2</Text>

        <View style={[styles.intro, compact && styles.introCompact]}>
          <Text style={[styles.title, compact && styles.titleCompact]}>See yourself whole.</Text>
          <Text style={[styles.description, compact && styles.descriptionCompact]}>
            Bring your data together and let it speak the same language.
          </Text>
        </View>

        <View style={[styles.serviceList, compact && styles.serviceListCompact]}>
          {services.map((service) => (
            <ServiceCard
              compact={compact}
              connected={connectedServices.includes(service.id)}
              description={service.description}
              id={service.id}
              initial={service.initial}
              key={service.id}
              name={service.name}
              onToggle={toggleService}
            />
          ))}
        </View>
      </View>

      <View style={[styles.footer, compact && styles.footerCompact]}>
        <View style={styles.privacyRow}>
          <Image source="sf:lock.shield.fill" style={styles.privacyIcon} tintColor={colors.primary} />
          <Text style={[styles.privacyText, compact && styles.privacyTextCompact]}>
            Private by default. Your data stays yours.
          </Text>
        </View>

        <Pressable
          accessibilityRole="button"
          accessibilityState={{ disabled: !canContinue }}
          disabled={!canContinue}
          onPress={handleContinue}
          style={({ pressed }) => [
            styles.continueButton,
            compact && styles.continueButtonCompact,
            !canContinue && styles.continueButtonDisabled,
            pressed && styles.pressed,
          ]}
        >
          <Text
            style={[
              styles.continueButtonLabel,
              !canContinue && styles.continueButtonLabelDisabled,
            ]}
          >
            {canContinue ? 'Continue' : 'Connect a source to begin'}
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
    gap: 16,
  },
  screenCompact: {
    paddingHorizontal: 16,
    gap: 8,
  },
  header: {
    minHeight: 30,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerCompact: {
    minHeight: 24,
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
  main: {
    flex: 1,
    gap: 16,
  },
  mainCompact: {
    gap: 8,
  },
  stepLabel: {
    color: colors.primary,
    fontFamily: fonts.bodyBold,
    fontSize: 13,
    letterSpacing: 2.2,
  },
  stepLabelCompact: {
    fontSize: 11,
  },
  intro: {
    gap: 10,
  },
  introCompact: {
    gap: 4,
  },
  title: {
    maxWidth: 340,
    color: colors.text,
    fontFamily: fonts.heading,
    fontSize: 48,
    lineHeight: 50,
    letterSpacing: -0.6,
  },
  titleCompact: {
    fontSize: 38,
    lineHeight: 40,
  },
  description: {
    maxWidth: 355,
    color: colors.text,
    fontFamily: fonts.body,
    fontSize: 16,
    lineHeight: 23,
    opacity: 0.68,
  },
  descriptionCompact: {
    fontSize: 13,
    lineHeight: 18,
  },
  bodyCompact: {
    fontSize: 11,
  },
  serviceList: {
    gap: 10,
  },
  serviceListCompact: {
    gap: 6,
  },
  serviceCard: {
    minHeight: 86,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    paddingHorizontal: 14,
    gap: 12,
    borderWidth: 1,
    borderColor: 'rgba(23, 20, 17, 0.09)',
    borderRadius: 20,
    borderCurve: 'continuous',
  },
  serviceCardCompact: {
    minHeight: 62,
    paddingHorizontal: 10,
    gap: 8,
    borderRadius: 16,
  },
  serviceIcon: {
    width: 50,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(219, 99, 10, 0.12)',
    borderRadius: 16,
    borderCurve: 'continuous',
  },
  serviceIconCompact: {
    width: 38,
    height: 38,
    borderRadius: 12,
  },
  serviceInitial: {
    color: colors.primary,
    fontFamily: fonts.bodyBold,
    fontSize: 22,
  },
  serviceInitialCompact: {
    fontSize: 17,
  },
  serviceCopy: {
    flex: 1,
    gap: 3,
  },
  serviceName: {
    color: colors.text,
    fontFamily: fonts.bodyBold,
    fontSize: 16,
  },
  serviceNameCompact: {
    fontSize: 13,
  },
  serviceDescription: {
    color: colors.text,
    fontFamily: fonts.body,
    fontSize: 12,
    opacity: 0.58,
  },
  connectButton: {
    minWidth: 88,
    minHeight: 42,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    paddingHorizontal: 13,
    borderRadius: 15,
    borderCurve: 'continuous',
  },
  connectButtonCompact: {
    minWidth: 76,
    minHeight: 36,
    paddingHorizontal: 10,
    borderRadius: 13,
  },
  connectButtonConnected: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  connectButtonLabel: {
    color: colors.surface,
    fontFamily: fonts.bodySemibold,
    fontSize: 13,
  },
  connectButtonLabelConnected: {
    color: colors.primary,
  },
  footer: {
    gap: 12,
  },
  footerCompact: {
    gap: 7,
  },
  privacyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },
  privacyIcon: {
    width: 20,
    height: 20,
  },
  privacyText: {
    flex: 1,
    color: colors.text,
    fontFamily: fonts.bodyMedium,
    fontSize: 12,
    lineHeight: 17,
    opacity: 0.58,
  },
  privacyTextCompact: {
    fontSize: 10,
    lineHeight: 13,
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
    backgroundColor: 'rgba(23, 20, 17, 0.1)',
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

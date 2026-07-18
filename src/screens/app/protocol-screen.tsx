import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { colors } from '@/theme/colors';
import { fonts } from '@/theme/typography';

export function ProtocolScreen() {
  return (
    <ScrollView
      contentContainerStyle={styles.content}
      contentInsetAdjustmentBehavior="automatic"
      showsVerticalScrollIndicator={false}
      style={styles.screen}
    >
      <StatusBar style="dark" />

      <View style={styles.hero}>
        <View style={styles.priorityPill}>
          <View style={styles.priorityDot} />
          <Text style={styles.priorityLabel}>TOP PRIORITY</Text>
        </View>

        <View style={styles.heroCopy}>
          <Text style={styles.heroTitle}>Refuel{`\n`}the run</Text>
          <View style={styles.targetCopy}>
            <Text style={styles.target}>+400 kcal</Text>
            <Text style={styles.targetDetail}>~60g carbs · within 90 min</Text>
          </View>
        </View>
      </View>

      <View style={styles.detailCard}>
        <Text style={styles.summary}>
          You train 28 of 39 days but sit at 28 kcal/kg energy availability — under the line on
          24 of them. Refuelling right after training is what turns work into recovery, not
          fatigue.
        </Text>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>HEALTH AREAS AFFECTED</Text>
          <View style={styles.areaPills}>
            <View style={styles.areaPill}>
              <Text style={styles.areaPillLabel}>Daily Energy Balance</Text>
            </View>
            <View style={styles.areaPill}>
              <Text style={styles.areaPillLabel}>Deep-Sleep Fuel</Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>ADHERENCE</Text>
          <Text style={styles.adherence}>68% · 3-day streak</Text>
          <View style={styles.progressTrack}>
            <View style={styles.progressFill} />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>ANALYTICS</Text>
          <Text style={styles.analytics}>
            Energy availability up from{' '}
            <Text style={styles.analyticsHighlight}>26 to 31 kcal/kg</Text> over the last 7 days.
          </Text>
        </View>

        <View accessibilityLabel="Priority 1 of 4" style={styles.pageDots}>
          <View style={styles.activePageDot} />
          <View style={styles.pageDot} />
          <View style={styles.pageDot} />
          <View style={styles.pageDot} />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingHorizontal: 16,
    paddingTop: 18,
    paddingBottom: 32,
    gap: 14,
  },
  hero: {
    minHeight: 320,
    justifyContent: 'space-between',
    backgroundColor: colors.primary,
    padding: 20,
    borderRadius: 26,
    borderCurve: 'continuous',
    boxShadow: '0 16px 36px rgba(91, 35, 0, 0.20)',
  },
  priorityPill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.55)',
    paddingHorizontal: 14,
    paddingVertical: 8,
    gap: 9,
    borderRadius: 999,
  },
  priorityDot: {
    width: 8,
    height: 8,
    backgroundColor: colors.surface,
    borderRadius: 999,
  },
  priorityLabel: {
    color: colors.surface,
    fontFamily: fonts.bodyBold,
    fontSize: 11,
    lineHeight: 14,
    letterSpacing: 1.6,
  },
  heroCopy: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: 16,
  },
  heroTitle: {
    flex: 1,
    color: colors.surface,
    fontFamily: fonts.heading,
    fontSize: 50,
    lineHeight: 48,
    letterSpacing: -0.6,
  },
  targetCopy: {
    alignItems: 'flex-end',
    paddingBottom: 4,
    gap: 3,
  },
  target: {
    color: colors.surface,
    fontFamily: fonts.heading,
    fontSize: 34,
    lineHeight: 38,
  },
  targetDetail: {
    color: colors.surface,
    fontFamily: fonts.bodySemibold,
    fontSize: 11,
    lineHeight: 15,
    opacity: 0.74,
  },
  detailCard: {
    backgroundColor: colors.surface,
    padding: 20,
    gap: 26,
    borderWidth: 1,
    borderColor: 'rgba(23, 20, 17, 0.08)',
    borderRadius: 26,
    borderCurve: 'continuous',
  },
  summary: {
    color: colors.text,
    fontFamily: fonts.body,
    fontSize: 16,
    lineHeight: 25,
  },
  section: {
    gap: 11,
  },
  sectionLabel: {
    color: colors.text,
    fontFamily: fonts.bodyBold,
    fontSize: 11,
    lineHeight: 14,
    letterSpacing: 1.5,
    opacity: 0.45,
  },
  areaPills: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  areaPill: {
    borderWidth: 1,
    borderColor: 'rgba(23, 20, 17, 0.12)',
    backgroundColor: colors.background,
    paddingHorizontal: 13,
    paddingVertical: 9,
    borderRadius: 999,
  },
  areaPillLabel: {
    color: colors.text,
    fontFamily: fonts.bodySemibold,
    fontSize: 12,
  },
  adherence: {
    color: colors.text,
    fontFamily: fonts.bodySemibold,
    fontSize: 15,
    lineHeight: 20,
    opacity: 0.72,
  },
  progressTrack: {
    height: 8,
    overflow: 'hidden',
    backgroundColor: 'rgba(23, 20, 17, 0.08)',
    borderRadius: 999,
  },
  progressFill: {
    width: '68%',
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: 999,
  },
  analytics: {
    color: colors.text,
    fontFamily: fonts.body,
    fontSize: 15,
    lineHeight: 23,
  },
  analyticsHighlight: {
    color: colors.primary,
    fontFamily: fonts.bodySemibold,
  },
  pageDots: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  activePageDot: {
    width: 28,
    height: 8,
    backgroundColor: colors.text,
    borderRadius: 999,
  },
  pageDot: {
    width: 8,
    height: 8,
    backgroundColor: colors.text,
    borderRadius: 999,
    opacity: 0.16,
  },
});

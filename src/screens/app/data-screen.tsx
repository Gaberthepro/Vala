import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { colors } from '@/theme/colors';
import { fonts } from '@/theme/typography';

const areas = [
  {
    id: 'energy-balance',
    name: 'Daily Energy Balance',
    score: 92,
    signals: [
      ['Morning readiness', 'Strong', 'last 7 days'],
      ['Daily strain', 'Balanced', 'inside your range'],
      ['Recovery trend', '+8', 'this month'],
    ],
  },
  {
    id: 'fuel-timing',
    name: 'Fuel Timing',
    score: 88,
    signals: [
      ['First meal', '8:14 am', 'average time'],
      ['Post-training fuel', '42 min', 'after training'],
      ['Late meals', '1 day', 'this week'],
    ],
  },
  {
    id: 'steady-energy',
    name: 'Steady Energy',
    score: 78,
    signals: [
      ['Afternoon caffeine', '14 days', 'cup after 2pm'],
      ['Added sugar', '51 g/day', 'spikes & dips'],
      ['Low-fibre days', '18 / 39', 'under 20g fibre'],
    ],
  },
  {
    id: 'deep-sleep-fuel',
    name: 'Deep-Sleep Fuel',
    score: 84,
    signals: [
      ['Last meal window', '2h 18m', 'before bed'],
      ['Sleep consistency', '6 / 7', 'days on target'],
      ['Night recovery', '+6', 'this month'],
    ],
  },
  {
    id: 'movement-vitality',
    name: 'Movement Vitality',
    score: 88,
    signals: [
      ['Weekly movement', '5 days', 'active days'],
      ['Strain balance', 'On target', 'healthy range'],
      ['Rest-day movement', '42 min', 'average'],
    ],
  },
] as const;

type AreaId = (typeof areas)[number]['id'];

export function DataScreen() {
  const [expandedArea, setExpandedArea] = useState<AreaId | null>('steady-energy');

  function toggleArea(id: AreaId) {
    setExpandedArea((current) => (current === id ? null : id));
  }

  return (
    <ScrollView
      contentContainerStyle={styles.content}
      contentInsetAdjustmentBehavior="automatic"
      showsVerticalScrollIndicator={false}
      style={styles.screen}
    >
      <StatusBar style="dark" />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>Energy optimisation</Text>
        <Text style={styles.overallScore}>86</Text>
      </View>

      <Text style={styles.description}>
        Five areas roll up into your 86 score. Tap any area to see the wearable and nutrition
        signals behind it.
      </Text>

      <View style={styles.areaList}>
        {areas.map((area) => {
          const isExpanded = expandedArea === area.id;

          return (
            <View key={area.id} style={styles.card}>
              <Pressable
                accessibilityRole="button"
                accessibilityState={{ expanded: isExpanded }}
                onPress={() => toggleArea(area.id)}
                style={({ pressed }) => [styles.cardButton, pressed && styles.cardPressed]}
              >
                <View style={styles.cardHeader}>
                  <View style={styles.cardTitleRow}>
                    <Text style={styles.cardTitle}>{area.name}</Text>
                    {area.id === 'steady-energy' ? (
                      <View style={styles.focusPill}>
                        <Text style={styles.focusLabel}>FOCUS</Text>
                      </View>
                    ) : null}
                  </View>

                  <View style={styles.scoreRow}>
                    <Text style={styles.areaScore}>{area.score}</Text>
                    <Text style={[styles.chevron, isExpanded && styles.chevronExpanded]}>⌄</Text>
                  </View>
                </View>

                <View style={styles.progressTrack}>
                  <View style={[styles.progressFill, { width: `${area.score}%` }]} />
                </View>
              </Pressable>

              {isExpanded ? (
                <View style={styles.details}>
                  <Text style={styles.detailsLabel}>WHAT’S BEHIND THIS</Text>

                  {area.signals.map(([label, value, note]) => (
                    <View key={label} style={styles.signalRow}>
                      <View style={styles.signalDot} />
                      <Text style={styles.signalLabel}>{label}</Text>
                      <View style={styles.signalCopy}>
                        <Text style={styles.signalValue}>{value}</Text>
                        <Text style={styles.signalNote}>{note}</Text>
                      </View>
                    </View>
                  ))}
                </View>
              ) : null}
            </View>
          );
        })}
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
    paddingBottom: 34,
    gap: 14,
  },
  header: {
    minHeight: 46,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  headerTitle: {
    flex: 1,
    color: colors.text,
    fontFamily: fonts.heading,
    fontSize: 30,
    lineHeight: 35,
    letterSpacing: -0.3,
  },
  overallScore: {
    color: colors.primary,
    fontFamily: fonts.heading,
    fontSize: 38,
    lineHeight: 42,
    fontVariant: ['tabular-nums'],
  },
  description: {
    color: colors.text,
    fontFamily: fonts.body,
    fontSize: 15,
    lineHeight: 22,
    opacity: 0.64,
  },
  areaList: {
    gap: 12,
  },
  card: {
    overflow: 'hidden',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: 'rgba(23, 20, 17, 0.09)',
    borderRadius: 20,
    borderCurve: 'continuous',
  },
  cardButton: {
    padding: 18,
    gap: 16,
  },
  cardPressed: {
    backgroundColor: 'rgba(219, 99, 10, 0.04)',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  cardTitleRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
  },
  cardTitle: {
    color: colors.text,
    fontFamily: fonts.bodySemibold,
    fontSize: 17,
    lineHeight: 22,
  },
  focusPill: {
    backgroundColor: 'rgba(219, 99, 10, 0.11)',
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 999,
  },
  focusLabel: {
    color: colors.primary,
    fontFamily: fonts.bodyBold,
    fontSize: 10,
    lineHeight: 12,
    letterSpacing: 0.8,
  },
  scoreRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  areaScore: {
    color: colors.primary,
    fontFamily: fonts.heading,
    fontSize: 30,
    lineHeight: 32,
    fontVariant: ['tabular-nums'],
  },
  chevron: {
    color: colors.text,
    fontFamily: fonts.bodySemibold,
    fontSize: 20,
    lineHeight: 22,
    opacity: 0.42,
    transform: [{ rotate: '0deg' }],
  },
  chevronExpanded: {
    transform: [{ rotate: '180deg' }],
  },
  progressTrack: {
    height: 8,
    overflow: 'hidden',
    backgroundColor: 'rgba(23, 20, 17, 0.08)',
    borderRadius: 999,
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: 999,
  },
  details: {
    paddingHorizontal: 18,
    paddingBottom: 8,
  },
  detailsLabel: {
    paddingBottom: 10,
    color: colors.primary,
    fontFamily: fonts.bodyBold,
    fontSize: 11,
    lineHeight: 14,
    letterSpacing: 1.5,
  },
  signalRow: {
    minHeight: 68,
    flexDirection: 'row',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: 'rgba(23, 20, 17, 0.08)',
    gap: 10,
  },
  signalDot: {
    width: 9,
    height: 9,
    backgroundColor: colors.primary,
    borderRadius: 999,
  },
  signalLabel: {
    flex: 1,
    color: colors.text,
    fontFamily: fonts.body,
    fontSize: 14,
    lineHeight: 19,
  },
  signalCopy: {
    maxWidth: 130,
    alignItems: 'flex-end',
    gap: 2,
  },
  signalValue: {
    color: colors.text,
    fontFamily: fonts.bodySemibold,
    fontSize: 13,
    lineHeight: 18,
    textAlign: 'right',
  },
  signalNote: {
    color: colors.text,
    fontFamily: fonts.bodyMedium,
    fontSize: 11,
    lineHeight: 15,
    textAlign: 'right',
    opacity: 0.45,
  },
});

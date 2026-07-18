import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Line, Path, Text as SvgText } from 'react-native-svg';

import { colors } from '@/theme/colors';
import { fonts } from '@/theme/typography';

type ProjectionChartProps = {
  end: number;
  high: number;
  low: number;
  start: number;
  steady?: boolean;
};

function ProjectionChart({ end, high, low, start, steady = false }: ProjectionChartProps) {
  const curvePath = steady
    ? 'M 30 140 C 82 108, 150 84, 292 76'
    : 'M 30 142 C 76 96, 140 72, 292 66';
  const areaPath = steady
    ? 'M 30 140 C 82 94, 158 54, 292 42 L 292 124 C 178 108, 90 116, 30 140 Z'
    : 'M 30 142 C 72 78, 148 46, 292 34 L 292 126 C 174 108, 88 116, 30 142 Z';

  return (
    <View
      accessibilityLabel={`Projection from ${start} to ${end} over 12 weeks`}
      accessibilityRole="image"
      style={styles.chartFrame}
    >
      <Svg height={190} viewBox="0 0 330 190" width="100%">
        <Line stroke="rgba(23, 20, 17, 0.10)" strokeDasharray="3 6" x1="30" x2="292" y1="38" y2="38" />
        <Line stroke="rgba(23, 20, 17, 0.10)" strokeDasharray="3 6" x1="30" x2="292" y1="92" y2="92" />
        <Line stroke="rgba(23, 20, 17, 0.10)" strokeDasharray="3 6" x1="30" x2="292" y1="146" y2="146" />

        <Path d={areaPath} fill="rgba(219, 99, 10, 0.12)" />
        <Path d={curvePath} fill="none" stroke={colors.primary} strokeLinecap="round" strokeWidth="4" />

        <Circle cx="30" cy={steady ? 140 : 142} fill={colors.primary} r="5" />
        <Circle cx="292" cy={steady ? 76 : 66} fill={colors.primary} r="5" />

        <SvgText fill="rgba(23, 20, 17, 0.45)" fontFamily={fonts.body} fontSize="11" x="4" y="42">
          {high}
        </SvgText>
        <SvgText fill="rgba(23, 20, 17, 0.45)" fontFamily={fonts.body} fontSize="11" x="4" y="96">
          {Math.round((high + low) / 2)}
        </SvgText>
        <SvgText fill="rgba(23, 20, 17, 0.45)" fontFamily={fonts.body} fontSize="11" x="4" y="150">
          {low}
        </SvgText>

        <SvgText fill={colors.primary} fontFamily={fonts.bodySemibold} fontSize="12" x="38" y="158">
          {start}
        </SvgText>
        <SvgText fill={colors.primary} fontFamily={fonts.bodySemibold} fontSize="12" x="300" y={steady ? 80 : 70}>
          {end}
        </SvgText>

        <SvgText fill="rgba(23, 20, 17, 0.45)" fontFamily={fonts.body} fontSize="10" x="23" y="180">
          W1
        </SvgText>
        <SvgText fill="rgba(23, 20, 17, 0.45)" fontFamily={fonts.body} fontSize="10" x="103" y="180">
          W4
        </SvgText>
        <SvgText fill="rgba(23, 20, 17, 0.45)" fontFamily={fonts.body} fontSize="10" x="180" y="180">
          W7
        </SvgText>
        <SvgText fill="rgba(23, 20, 17, 0.45)" fontFamily={fonts.body} fontSize="10" x="254" y="180">
          W12
        </SvgText>
      </Svg>
    </View>
  );
}

type ProjectionCardProps = ProjectionChartProps & {
  description: string;
  items: readonly string[];
  title: string;
};

function ProjectionCard({ description, items, title, ...chartProps }: ProjectionCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>{title}</Text>
      <Text style={styles.cardDescription}>{description}</Text>

      <ProjectionChart {...chartProps} />

      <View style={styles.itemsSection}>
        <Text style={styles.itemsLabel}>PROTOCOL ITEMS DRIVING THIS</Text>
        {items.map((item) => (
          <View key={item} style={styles.itemRow}>
            <View style={styles.itemDot} />
            <Text style={styles.itemText}>{item}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

export function ProgressScreen() {
  return (
    <ScrollView
      contentContainerStyle={styles.content}
      contentInsetAdjustmentBehavior="automatic"
      showsVerticalScrollIndicator={false}
      style={styles.screen}
    >
      <StatusBar style="dark" />

      <Text style={styles.eyebrow}>3-MONTH PROJECTIONS · SIMULATED ADHERENCE</Text>

      <ProjectionCard
        description="Behavioural signal. Fastest mover — felt within 2–3 weeks."
        end={70}
        high={95}
        items={['Caffeine curfew — last cup by 14:00', 'Refuel the run — steadier energy all day']}
        low={30}
        start={37}
        title="Steady Energy"
      />

      <ProjectionCard
        description="Recovery-led. Builds steadily over 4–6 weeks."
        end={80}
        high={100}
        items={['Refuel the run — support overnight repair', 'Fuel timing — finish eating earlier']}
        low={55}
        start={64}
        steady
        title="Deep-Sleep Fuel"
      />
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
    paddingTop: 24,
    paddingBottom: 36,
    gap: 16,
  },
  eyebrow: {
    color: colors.text,
    fontFamily: fonts.bodyBold,
    fontSize: 11,
    lineHeight: 15,
    letterSpacing: 1.7,
    opacity: 0.48,
  },
  card: {
    backgroundColor: colors.surface,
    padding: 20,
    gap: 8,
    borderWidth: 1,
    borderColor: 'rgba(23, 20, 17, 0.09)',
    borderRadius: 24,
    borderCurve: 'continuous',
  },
  cardTitle: {
    color: colors.text,
    fontFamily: fonts.heading,
    fontSize: 31,
    lineHeight: 35,
  },
  cardDescription: {
    color: colors.text,
    fontFamily: fonts.body,
    fontSize: 14,
    lineHeight: 21,
    opacity: 0.62,
  },
  chartFrame: {
    width: '100%',
    paddingTop: 4,
  },
  itemsSection: {
    gap: 10,
  },
  itemsLabel: {
    color: colors.text,
    fontFamily: fonts.bodyBold,
    fontSize: 10,
    lineHeight: 13,
    letterSpacing: 1.4,
    opacity: 0.46,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  itemDot: {
    width: 6,
    height: 6,
    backgroundColor: colors.primary,
    borderRadius: 999,
    marginTop: 7,
  },
  itemText: {
    flex: 1,
    color: colors.text,
    fontFamily: fonts.bodyMedium,
    fontSize: 13,
    lineHeight: 20,
  },
});

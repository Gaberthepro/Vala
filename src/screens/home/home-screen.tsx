import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors } from '@/theme/colors';
import { fonts } from '@/theme/typography';

export function HomeScreen() {
  const safeAreaInsets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.screen,
        {
          paddingTop: safeAreaInsets.top + 10,
          paddingBottom: Math.max(safeAreaInsets.bottom, 14),
        },
      ]}
    >
      <StatusBar style="dark" />
      <Text style={styles.brand}>vala</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: colors.background,
    paddingHorizontal: 22,
  },
  brand: {
    color: colors.text,
    fontFamily: fonts.heading,
    fontSize: 24,
  },
});

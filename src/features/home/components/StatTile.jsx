import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import AppText from '../../../components/ui/AppText';
import { BORDER_WIDTH, COLORS, RADIUS, SPACING } from '../../../constants/theme';

/**
 * Small number + caption tile (Home stats row).
 *
 * @param {string|number} value
 * @param {string}        label
 */
const StatTile = ({ value, label }) => (
  <View style={styles.tile} accessible accessibilityLabel={`${value} ${label}`}>
    <AppText variant="title2">{value}</AppText>
    <AppText variant="caption1" color={COLORS.textSecondary}>
      {label}
    </AppText>
  </View>
);

const styles = StyleSheet.create({
  tile: {
    flex: 1,
    gap: SPACING.xxs,
    padding: SPACING.xxl,
    borderWidth: BORDER_WIDTH.thin,
    borderColor: COLORS.borderSubtle,
    borderRadius: RADIUS.xxl,
    backgroundColor: COLORS.white,
  },
});

export default memo(StatTile);

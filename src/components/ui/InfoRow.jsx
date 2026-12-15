import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import AppText from './AppText';
import { COLORS, SIZES, SPACING } from '../../constants/theme';

/**
 * Read-only "label … value" row (Figma "Form Row" – detail style).
 *
 * @param {string} label
 * @param {string} value
 * @param {string} valueColor - e.g. placeholder colour for an empty value
 */
const InfoRow = ({ label, value, valueColor = COLORS.textPrimary, style }) => (
  <View style={[styles.row, style]} accessible accessibilityLabel={`${label}, ${value}`}>
    <AppText variant="subheadline" color={COLORS.textSecondary} style={styles.label}>
      {label}
    </AppText>
    <AppText variant="subheadline" color={valueColor} style={styles.value}>
      {value}
    </AppText>
  </View>
);

const styles = StyleSheet.create({
  row: {
    minHeight: SIZES.infoRowHeight,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xl,
    paddingHorizontal: SPACING.s16,
    paddingVertical: SPACING.xl,
  },
  label: {
    flex: 1,
  },
  value: {
    width: SIZES.infoValueWidth,
    textAlign: 'right',
  },
});

export default memo(InfoRow);

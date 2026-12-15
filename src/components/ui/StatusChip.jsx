import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import AppText from './AppText';
import { COLORS, CONTROL_SIZES, RADIUS, SPACING } from '../../constants/theme';

/** Figma "Status Chip" tones: background + text / dot colour. */
const TONES = {
  blue: { background: COLORS.primaryTint, color: COLORS.primary },
  orange: { background: COLORS.warningSurface, color: COLORS.warningText },
  gray: { background: COLORS.divider, color: COLORS.textSecondary },
  green: { background: COLORS.successSurface, color: COLORS.successText },
  red: { background: COLORS.dangerTint, color: COLORS.danger },
};

/**
 * Small rounded status pill with a dot.
 *
 * @param {string} label
 * @param {'blue'|'orange'|'gray'|'green'|'red'} tone
 */
const StatusChip = ({ label, tone = 'blue', style }) => {
  const { background, color } = TONES[tone];
  return (
    <View style={[styles.chip, { backgroundColor: background }, style]}>
      <View style={[styles.dot, { backgroundColor: color }]} />
      <AppText variant="footnoteSemiBold" color={color}>
        {label}
      </AppText>
    </View>
  );
};

const styles = StyleSheet.create({
  chip: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.full,
  },
  dot: {
    width: CONTROL_SIZES.statusDot,
    height: CONTROL_SIZES.statusDot,
    borderRadius: RADIUS.full,
  },
});

export default memo(StatusChip);

import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import { COLORS, CONTROL_SIZES, RADIUS, SPACING } from '../../constants/theme';

const SegmentedProgress = ({ done, total, style }) => (
  <View
    style={[styles.row, style]}
    accessibilityRole="progressbar"
    accessibilityValue={{ min: 0, max: total, now: done }}
  >
    {Array.from({ length: total }, (_, index) => (
      <View
        key={index}
        style={[styles.segment, index < done ? styles.filled : styles.empty]}
      />
    ))}
  </View>
);

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: SPACING.xs,
  },
  segment: {
    flex: 1,
    height: CONTROL_SIZES.progressBar,
    borderRadius: RADIUS.full,
  },
  filled: {
    backgroundColor: COLORS.primary,
  },
  empty: {
    backgroundColor: COLORS.divider,
  },
});

export default memo(SegmentedProgress);

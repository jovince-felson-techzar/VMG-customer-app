import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import AppText from './AppText';
import SegmentedProgress from './SegmentedProgress';
import { COLORS, SPACING } from '../../constants/theme';

const StepHeader = ({ step, total, title, description, style }) => (
  <View style={[styles.container, style]}>
    <AppText variant="footnoteSemiBold" color={COLORS.primary}>
      {`STEP ${step} OF ${total}`}
    </AppText>
    <AppText variant="title1" accessibilityRole="header">
      {title}
    </AppText>
    <AppText variant="subheadline" color={COLORS.textSecondary}>
      {description}
    </AppText>
    <SegmentedProgress done={step} total={total} style={styles.progress} />
  </View>
);

const styles = StyleSheet.create({
  container: {
    gap: SPACING.sm,
  },
  progress: {
    paddingTop: SPACING.md,
  },
});

export default memo(StepHeader);

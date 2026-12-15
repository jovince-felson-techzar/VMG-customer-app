import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import AppText from './AppText';
import {
  AVATAR_SIZES,
  BORDER_WIDTH,
  COLORS,
  CONTROL_SIZES,
  RADIUS,
  SPACING,
} from '../../constants/theme';

/**
 * Numbered vertical steps with a connector line (Figma "What happens next").
 *
 * @param {Array}  steps   - [{ title, description }]
 * @param {number} current - index of the highlighted step (0-based)
 */
const NumberedSteps = ({ steps, current = 0 }) => (
  <View>
    {steps.map((step, index) => {
      const active = index === current;
      const isLast = index === steps.length - 1;
      return (
        <View key={step.title} style={styles.row}>
          <View style={styles.track}>
            <View style={[styles.marker, active ? styles.markerActive : styles.markerTodo]}>
              <AppText variant="caption2SemiBold" color={active ? COLORS.white : COLORS.textTertiary}>
                {index + 1}
              </AppText>
            </View>
            {!isLast ? <View style={styles.line} /> : null}
          </View>
          <View style={styles.texts}>
            <AppText variant="subheadlineSemiBold">{step.title}</AppText>
            <AppText variant="footnote" color={COLORS.textSecondary}>
              {step.description}
            </AppText>
          </View>
        </View>
      );
    })}
  </View>
);

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: SPACING.xl,
  },
  track: {
    alignItems: 'center',
  },
  marker: {
    width: AVATAR_SIZES.step,
    height: AVATAR_SIZES.step,
    borderRadius: RADIUS.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  markerActive: {
    backgroundColor: COLORS.primary,
  },
  markerTodo: {
    backgroundColor: COLORS.white,
    borderWidth: BORDER_WIDTH.regular,
    borderColor: COLORS.radioBorder,
  },
  line: {
    flex: 1,
    minHeight: CONTROL_SIZES.stepLine.height,
    width: CONTROL_SIZES.stepLine.width,
    backgroundColor: COLORS.radioBorder,
  },
  texts: {
    flex: 1,
    gap: SPACING.xxs,
    paddingTop: SPACING.xxs,
  },
});

export default memo(NumberedSteps);

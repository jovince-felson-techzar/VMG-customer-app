import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import AppText from './AppText';
import IconBox from './IconBox';
import {
  BORDER_WIDTH,
  COLORS,
  CONTROL_SIZES,
  ICON_SIZES,
  RADIUS,
  SPACING,
} from '../../constants/theme';
import { HomeStepCheckIcon } from '../../assets/icons';

/**
 * Vertical progress timeline (approval steps, trip status).
 *
 * @param {Array}  steps      - [{ label, meta, description, note, status: 'done'|'current'|'todo' }]
 *                              `meta` shows on the right (date / time), `description`
 *                              under the current step (brand colour), `note` under any step.
 * @param {number} lineHeight - minimum connector height between dots
 * @param {Component} CheckIcon - tick drawn in "done" dots
 */
const Timeline = ({
  steps,
  lineHeight = CONTROL_SIZES.timelineLine.height,
  CheckIcon = HomeStepCheckIcon,
}) => (
  <View>
    {steps.map((item, index) => {
      const isLast = index === steps.length - 1;
      const { status } = item;

      return (
        <View key={item.label} style={styles.row}>
          <View style={styles.track}>
            {status === 'done' ? (
              <View style={[styles.dot, styles.dotDone]}>
                <IconBox Icon={CheckIcon} size={ICON_SIZES.xxs} />
              </View>
            ) : (
              <View style={[styles.dot, status === 'current' ? styles.dotCurrent : styles.dotTodo]} />
            )}
            {!isLast ? (
              <View
                style={[
                  styles.line,
                  { minHeight: lineHeight },
                  status === 'done' ? styles.lineDone : styles.lineTodo,
                ]}
              />
            ) : null}
          </View>

          <View style={styles.body}>
            <View style={styles.texts}>
              <AppText
                variant={status === 'current' ? 'subheadlineSemiBold' : 'subheadline'}
                color={status === 'todo' ? COLORS.textTertiary : COLORS.textPrimary}
                style={styles.label}
              >
                {item.label}
              </AppText>
              {item.meta ? (
                <AppText variant="footnote" color={COLORS.textTertiary}>
                  {item.meta}
                </AppText>
              ) : null}
            </View>
            {item.description && status === 'current' ? (
              <AppText variant="footnote" color={COLORS.primary}>
                {item.description}
              </AppText>
            ) : null}
            {item.note ? (
              <AppText variant="footnote" color={COLORS.textSecondary}>
                {item.note}
              </AppText>
            ) : null}
          </View>
        </View>
      );
    })}
  </View>
);

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'stretch',
    gap: SPACING.xl,
  },
  track: {
    alignItems: 'center',
  },
  dot: {
    width: CONTROL_SIZES.stepDot,
    height: CONTROL_SIZES.stepDot,
    borderRadius: RADIUS.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dotDone: {
    backgroundColor: COLORS.primary,
  },
  dotCurrent: {
    backgroundColor: COLORS.white,
    borderWidth: BORDER_WIDTH.stepCurrent,
    borderColor: COLORS.primary,
  },
  dotTodo: {
    backgroundColor: COLORS.white,
    borderWidth: BORDER_WIDTH.regular,
    borderColor: COLORS.radioBorder,
  },
  line: {
    flex: 1,
    width: CONTROL_SIZES.timelineLine.width,
  },
  lineDone: {
    backgroundColor: COLORS.primary,
  },
  lineTodo: {
    backgroundColor: COLORS.divider,
  },
  body: {
    flex: 1,
    gap: SPACING.xxs,
  },
  texts: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: SPACING.md,
  },
  label: {
    flexShrink: 1,
  },
});

export default memo(Timeline);

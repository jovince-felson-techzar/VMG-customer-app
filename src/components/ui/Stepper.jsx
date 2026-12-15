import React, { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import AppText from './AppText';
import IconBox from './IconBox';
import { COLORS, ICON_SIZES, OPACITY, RADIUS, SPACING } from '../../constants/theme';
import { MinusIcon, PlusIcon } from '../../assets/icons';

/**
 * − value + stepper (Figma "Stepper").
 *
 * @param {number}   value
 * @param {Function} onChange - called with the new value
 * @param {number}   min
 * @param {number}   max
 * @param {string}   label    - accessibility label
 */
const Stepper = ({ value, onChange, min = 0, max = Infinity, label }) => {
  const canDecrease = value > min;
  const canIncrease = value < max;

  return (
    <View style={styles.stepper} accessibilityLabel={label}>
      <Pressable
        onPress={() => onChange(value - 1)}
        disabled={!canDecrease}
        hitSlop={SPACING.xs}
        accessibilityRole="button"
        accessibilityLabel={`Decrease ${label ?? ''}`}
        style={({ pressed }) => [styles.cell, (pressed || !canDecrease) && styles.dimmed]}
      >
        <IconBox Icon={MinusIcon} size={ICON_SIZES.lg} />
      </Pressable>
      <View style={styles.cell}>
        <AppText variant="headline">{value}</AppText>
      </View>
      <Pressable
        onPress={() => onChange(value + 1)}
        disabled={!canIncrease}
        hitSlop={SPACING.xs}
        accessibilityRole="button"
        accessibilityLabel={`Increase ${label ?? ''}`}
        style={({ pressed }) => [styles.cell, (pressed || !canIncrease) && styles.dimmed]}
      >
        <IconBox Icon={PlusIcon} size={ICON_SIZES.lg} />
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.white,
  },
  cell: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.sm,
  },
  dimmed: {
    opacity: OPACITY.pressed,
  },
});

export default memo(Stepper);

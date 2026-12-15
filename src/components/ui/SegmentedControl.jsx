import React, { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import AppText from './AppText';
import { COLORS, RADIUS, SHADOWS, SPACING } from '../../constants/theme';

/**
 * iOS-style segmented control (Figma "Goods Type").
 *
 * @param {string[]} options
 * @param {string}   value    - selected option
 * @param {Function} onChange - called with the tapped option
 */
const SegmentedControl = ({ options, value, onChange, style }) => (
  <View style={[styles.track, style]} accessibilityRole="tablist">
    {options.map(option => {
      const selected = option === value;
      return (
        <Pressable
          key={option}
          onPress={() => onChange(option)}
          accessibilityRole="tab"
          accessibilityState={{ selected }}
          style={[styles.segment, selected && styles.selected]}
        >
          <AppText
            variant={selected ? 'subheadlineSemiBold' : 'subheadline'}
            color={selected ? COLORS.textPrimary : COLORS.textBody}
          >
            {option}
          </AppText>
        </Pressable>
      );
    })}
  </View>
);

const styles = StyleSheet.create({
  track: {
    flexDirection: 'row',
    gap: SPACING.xxs,
    padding: SPACING.xxs,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.fill,
  },
  segment: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.md,
    borderRadius: RADIUS.sm,
  },
  selected: {
    backgroundColor: COLORS.white,
    boxShadow: SHADOWS.control,
  },
});

export default memo(SegmentedControl);

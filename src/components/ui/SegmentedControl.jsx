import React, { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import AppText from './AppText';
import { COLORS, RADIUS, SHADOWS, SPACING, TEXT_FIT } from '../../constants/theme';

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
            numberOfLines={TEXT_FIT.segment.maxLines}
            adjustsFontSizeToFit
            minimumFontScale={TEXT_FIT.segment.minScale}
            style={styles.label}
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
  // Width follows the label (longer labels such as "Pending POD" get more
  // room) and the spare space is shared equally, so every label stays on one line.
  segment: {
    flexGrow: 1,
    flexShrink: 1,
    flexBasis: 'auto',
    minWidth: 0,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.md,
    borderRadius: RADIUS.sm,
  },
  label: {
    textAlign: 'center',
  },
  selected: {
    backgroundColor: COLORS.white,
    boxShadow: SHADOWS.control,
  },
});

export default memo(SegmentedControl);

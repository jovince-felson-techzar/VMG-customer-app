import React, { forwardRef, memo } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { COLORS, ICON_SIZES, INPUT_TEXT, SIZES, SPACING } from '../../constants/theme';

/**
 * iOS-style inset text field row with icons (Figma: "Field Row").
 * Used on the login screen.
 *
 * @param {Component} LeftIcon         - icon from assets/icons shown on the left
 * @param {Component} RightIcon        - optional icon from assets/icons on the right
 * @param {Function}  onRightIconPress - called when the right icon is tapped
 * Any other prop is passed to the underlying TextInput.
 */
const FieldRow = forwardRef(
  ({ LeftIcon, RightIcon, onRightIconPress, rightIconLabel, style, ...inputProps }, ref) => (
    <View style={[styles.row, style]}>
      {LeftIcon ? <LeftIcon width={ICON_SIZES.default} height={ICON_SIZES.default} /> : null}
      <TextInput
        ref={ref}
        style={styles.input}
        placeholderTextColor={COLORS.placeholder}
        selectionColor={COLORS.primary}
        {...inputProps}
      />
      {RightIcon ? (
        <Pressable
          onPress={onRightIconPress}
          hitSlop={SPACING.xl}
          accessibilityRole="button"
          accessibilityLabel={rightIconLabel}
        >
          <RightIcon width={ICON_SIZES.default} height={ICON_SIZES.default} />
        </Pressable>
      ) : null}
    </View>
  ),
);

const styles = StyleSheet.create({
  row: {
    height: SIZES.fieldRowHeight,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xl,
    paddingHorizontal: SPACING.s16,
    backgroundColor: COLORS.fieldBackground,
  },
  input: {
    ...INPUT_TEXT,
    flex: 1,
    height: '100%',
    padding: SPACING.none,
    color: COLORS.textPrimary,
    includeFontPadding: false,
  },
});

export default memo(FieldRow);

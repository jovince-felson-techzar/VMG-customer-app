import React, { forwardRef, memo } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import AppText from './AppText';
import IconBox from './IconBox';
import Toggle from './Toggle';
import { COLORS, ICON_SIZES, INPUT_TEXT, SIZES, SPACING } from '../../constants/theme';
import { ChevronsIcon, RegisterLockIcon } from '../../assets/icons';

/**
 * Grouped form row with a small label above the value (Figma "Form Row").
 *
 * @param {'input'|'select'|'locked'|'toggle'} type
 * @param {string}   label
 * @param {string}   value
 * @param {string}   placeholder
 * @param {Function} onChangeText  - input
 * @param {Function} onPress       - select (opens a picker)
 * @param {boolean}  toggled       - toggle
 * @param {Function} onToggle      - toggle
 * Any other prop is passed to the TextInput (type "input").
 */
const FormRow = forwardRef(
  (
    { type = 'input', label, value, placeholder, onChangeText, onPress, toggled, onToggle, style, ...inputProps },
    ref,
  ) => {
    if (type === 'toggle') {
      return (
        <View style={[styles.row, styles.toggleRow, style]}>
          <AppText variant="body" style={styles.flex}>
            {label}
          </AppText>
          <Toggle value={toggled} onValueChange={onToggle} accessibilityLabel={label} />
        </View>
      );
    }

    if (type === 'select' || type === 'locked') {
      const isLocked = type === 'locked';
      const hasValue = !!value;
      return (
        <Pressable
          onPress={onPress}
          disabled={isLocked}
          accessibilityRole={isLocked ? 'text' : 'button'}
          accessibilityLabel={`${label}, ${value || placeholder || ''}`}
          accessibilityState={{ disabled: isLocked }}
          style={[styles.row, style]}
        >
          <View style={styles.text}>
            <AppText variant="caption1" color={COLORS.textSecondary}>
              {label}
            </AppText>
            <AppText
              variant="body"
              numberOfLines={1}
              color={
                isLocked ? COLORS.textTertiary : hasValue ? COLORS.textPrimary : COLORS.placeholder
              }
            >
              {value || placeholder}
            </AppText>
          </View>
          <IconBox Icon={isLocked ? RegisterLockIcon : ChevronsIcon} size={ICON_SIZES.lg} />
        </Pressable>
      );
    }

    return (
      <View style={[styles.row, style]}>
        <View style={styles.text}>
          <AppText variant="caption1" color={COLORS.textSecondary}>
            {label}
          </AppText>
          <TextInput
            ref={ref}
            style={styles.input}
            value={value}
            onChangeText={onChangeText}
            placeholder={placeholder}
            placeholderTextColor={COLORS.placeholder}
            selectionColor={COLORS.primary}
            accessibilityLabel={label}
            clearButtonMode="while-editing"
            {...inputProps}
          />
        </View>
      </View>
    );
  },
);

const styles = StyleSheet.create({
  row: {
    height: SIZES.formRowHeight,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xl,
    paddingHorizontal: SPACING.s16,
    backgroundColor: COLORS.fieldBackground,
  },
  toggleRow: {
    height: SIZES.toggleRowHeight,
  },
  flex: {
    flex: 1,
  },
  text: {
    flex: 1,
    gap: SPACING.xxs,
  },
  input: {
    ...INPUT_TEXT,
    height: SIZES.inputLineHeight,
    padding: SPACING.none,
    color: COLORS.textPrimary,
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
});

export default memo(FormRow);

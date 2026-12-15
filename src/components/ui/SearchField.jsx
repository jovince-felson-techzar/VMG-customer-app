import React, { memo } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import IconBox from './IconBox';
import { COLORS, ICON_SIZES, INPUT_TEXT, RADIUS, SIZES, SPACING } from '../../constants/theme';
import { SearchIcon } from '../../assets/icons';

/**
 * iOS-style search field (Figma "Search Field").
 *
 * @param {string}   value
 * @param {Function} onChangeText
 * @param {string}   placeholder
 */
const SearchField = ({ value, onChangeText, placeholder, style }) => (
  <View style={[styles.field, style]}>
    <IconBox Icon={SearchIcon} size={ICON_SIZES.lg} />
    <TextInput
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      placeholderTextColor={COLORS.searchPlaceholder}
      selectionColor={COLORS.primary}
      returnKeyType="search"
      clearButtonMode="while-editing"
      autoCorrect={false}
      style={styles.input}
      accessibilityLabel={placeholder}
    />
  </View>
);

const styles = StyleSheet.create({
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.fill,
  },
  input: {
    ...INPUT_TEXT,
    flex: 1,
    height: SIZES.inputLineHeight,
    padding: SPACING.none,
    color: COLORS.textPrimary,
    includeFontPadding: false,
  },
});

export default memo(SearchField);

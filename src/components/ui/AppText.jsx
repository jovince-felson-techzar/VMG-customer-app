import React, { memo } from 'react';
import { StyleSheet, Text } from 'react-native';
import { COLORS, TYPOGRAPHY } from '../../constants/theme';

/**
 * App-wide text component. Always use this instead of <Text> so the
 * global font settings (constants/fonts.js) apply everywhere.
 *
 * @param {keyof TYPOGRAPHY} variant - text style preset (default 'body')   
 * @param {string}           color   - text colour
 */
const AppText = ({ variant = 'body', color = COLORS.textPrimary, style, ...rest }) => (
  <Text style={[styles.base, TYPOGRAPHY[variant], { color }, style]} {...rest} />
);

const styles = StyleSheet.create({
  base: {
    includeFontPadding: false,
  },
});

export default memo(AppText);

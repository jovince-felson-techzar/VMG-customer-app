import React, { memo } from 'react';
import { StyleSheet, Text } from 'react-native';
import { COLORS, TYPOGRAPHY } from '../../constants/theme';

const AppText = ({
  variant = 'body',
  color = COLORS.textPrimary,
  style,
  ...rest
}) => (
  <Text
    style={[styles.base, TYPOGRAPHY[variant], { color }, style]}
    {...rest}
  />
);

const styles = StyleSheet.create({
  base: {
    includeFontPadding: false,
  },
});

export default memo(AppText);

import React, { memo } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import AppText from './AppText';
import {
  BORDER_WIDTH,
  COLORS,
  ICON_SIZES,
  OPACITY,
  RADIUS,
  SHADOWS,
  SIZES,
  SPACING,
} from '../../constants/theme';

/**
 * App button (Figma "Button" – Primary / Secondary).
 *
 * @param {'primary'|'secondary'} variant
 * @param {string}                title
 * @param {Component}             Icon    - optional icon from assets/icons
 * @param {Function}              onPress
 */
const Button = ({ variant = 'primary', title, Icon, onPress, disabled, style }) => {
  const isPrimary = variant === 'primary';

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={title}
      accessibilityState={{ disabled: !!disabled }}
      style={({ pressed }) => [
        styles.base,
        isPrimary ? styles.primary : styles.secondary,
        (pressed || disabled) && styles.dimmed,
        style,
      ]}
    >
      {Icon ? <Icon width={ICON_SIZES.default} height={ICON_SIZES.default} /> : null}
      <AppText variant="headline" color={isPrimary ? COLORS.white : COLORS.textPrimary}>
        {title}
      </AppText>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  base: {
    height: SIZES.buttonHeight,
    width: '100%',
    borderRadius: RADIUS.xl,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.md,
  },
  primary: {
    backgroundImage: `linear-gradient(to right, ${COLORS.primaryLight}, ${COLORS.primary})`,
    boxShadow: SHADOWS.button,
  },
  secondary: {
    backgroundColor: COLORS.white,
    borderWidth: BORDER_WIDTH.thin,
    borderColor: COLORS.border,
  },
  dimmed: {
    opacity: OPACITY.dimmed,
  },
});

export default memo(Button);

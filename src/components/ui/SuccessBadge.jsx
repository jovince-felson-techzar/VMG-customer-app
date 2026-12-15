import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import IconBox from './IconBox';
import { AVATAR_SIZES, COLORS, ICON_SIZES, RADIUS } from '../../constants/theme';
import { RegisterSuccessCheckIcon } from '../../assets/icons';

/**
 * Green check in a tinted circle (success / confirmation screens).
 *
 * @param {number}    size     - circle size (AVATAR_SIZES)
 * @param {number}    iconSize - check frame size (ICON_SIZES)
 * @param {Component} Icon     - check glyph exported at that size
 */
const SuccessBadge = ({
  size = AVATAR_SIZES.hero,
  iconSize = ICON_SIZES.hero,
  Icon = RegisterSuccessCheckIcon,
  style,
}) => (
  <View style={[styles.badge, { width: size, height: size }, style]}>
    <IconBox Icon={Icon} size={iconSize} />
  </View>
);

const styles = StyleSheet.create({
  badge: {
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.successTint,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default memo(SuccessBadge);

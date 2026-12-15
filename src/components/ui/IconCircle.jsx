import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import IconBox from './IconBox';
import { COLORS, ICON_SIZES, RADIUS } from '../../constants/theme';

/**
 * Icon centred in a round tile (list rows, action sheets, buttons).
 *
 * @param {Component} Icon            - icon from assets/icons
 * @param {number}    size            - circle size (AVATAR_SIZES)
 * @param {number}    iconSize        - icon frame size (ICON_SIZES)
 * @param {string}    backgroundColor
 */
const IconCircle = ({
  Icon,
  size,
  iconSize = ICON_SIZES.lg,
  backgroundColor = COLORS.fieldBackground,
  style,
}) => (
  <View style={[styles.circle, { width: size, height: size, backgroundColor }, style]}>
    <IconBox Icon={Icon} size={iconSize} />
  </View>
);

const styles = StyleSheet.create({
  circle: {
    borderRadius: RADIUS.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default memo(IconCircle);

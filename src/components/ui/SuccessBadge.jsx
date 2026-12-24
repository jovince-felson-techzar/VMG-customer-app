import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import IconBox from './IconBox';
import {
  AVATAR_SIZES,
  COLORS,
  ICON_SIZES,
  RADIUS,
} from '../../constants/theme';
import { RegisterSuccessCheckIcon } from '../../assets/icons';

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

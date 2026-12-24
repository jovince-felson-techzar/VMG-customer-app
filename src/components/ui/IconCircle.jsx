import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import IconBox from './IconBox';
import { COLORS, ICON_SIZES, RADIUS } from '../../constants/theme';

const IconCircle = ({
  Icon,
  size,
  iconSize = ICON_SIZES.lg,
  backgroundColor = COLORS.fieldBackground,
  style,
}) => (
  <View
    style={[
      styles.circle,
      { width: size, height: size, backgroundColor },
      style,
    ]}
  >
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

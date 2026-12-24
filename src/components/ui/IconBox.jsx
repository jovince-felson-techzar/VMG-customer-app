import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';

const IconBox = ({ Icon, size, style }) => (
  <View style={[styles.box, { width: size, height: size }, style]}>
    <Icon />
  </View>
);

const styles = StyleSheet.create({
  box: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default memo(IconBox);

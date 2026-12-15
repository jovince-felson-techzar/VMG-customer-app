import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';

/**
 * Places an icon glyph (SVG from assets/icons) in the square frame the
 * design uses for it. The SVG keeps its own exported width/height.
 *
 * @param {Component} Icon - icon component from assets/icons
 * @param {number}    size - frame size in dp (Figma icon frame)
 */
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

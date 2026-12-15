import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import { COLORS, RADIUS, SIZES, SPACING } from '../../constants/theme';

/**
 * Brand-gradient card ("Need a truck?", "Outstanding balance").
 *
 * @param {boolean} glow - draw the soft circle in the top-right corner
 */
const GradientCard = ({ glow = false, children, style }) => (
  <View style={[styles.card, style]}>
    {glow ? <View style={styles.glow} pointerEvents="none" /> : null}
    {children}
  </View>
);

const styles = StyleSheet.create({
  card: {
    padding: SPACING.s20,
    borderRadius: RADIUS.xxxl,
    overflow: 'hidden',
    backgroundImage: `linear-gradient(145deg, ${COLORS.primaryLight} 0%, ${COLORS.primaryDark} 71%)`,
  },
  glow: {
    position: 'absolute',
    left: SIZES.ctaGlow.left,
    top: SIZES.ctaGlow.top,
    width: SIZES.ctaGlow.size,
    height: SIZES.ctaGlow.size,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.onPrimaryGlow,
  },
});

export default memo(GradientCard);

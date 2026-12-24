import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import { COLORS, RADIUS, SPACING } from '../../../constants/theme';

const AmountCard = ({ children }) => (
  <View style={styles.card}>{children}</View>
);

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    gap: SPACING.sm,
    padding: SPACING.s20,
    borderRadius: RADIUS.xxl,
    backgroundColor: COLORS.white,
  },
});

export default memo(AmountCard);

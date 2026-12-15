import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import AppText from '../../../components/ui/AppText';
import { COLORS, SPACING } from '../../../constants/theme';

/**
 * Equal-width label / value columns, e.g. Pickup · Load · Price.
 *
 * @param {Array} items - [{ label, value, color }]
 */
const DetailColumns = ({ items }) => (
  <View style={styles.row}>
    {items.map(item => (
      <View key={item.label} style={styles.column}>
        <AppText variant="caption1" color={COLORS.textSecondary}>
          {item.label}
        </AppText>
        <AppText variant="subheadlineSemiBold" color={item.color ?? COLORS.textPrimary}>
          {item.value}
        </AppText>
      </View>
    ))}
  </View>
);

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: SPACING.xl,
  },
  column: {
    flex: 1,
    gap: SPACING.xxs,
  },
});

export default memo(DetailColumns);

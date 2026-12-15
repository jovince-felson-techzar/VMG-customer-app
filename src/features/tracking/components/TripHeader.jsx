import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import AppText from '../../../components/ui/AppText';
import StatusChip from '../../../components/ui/StatusChip';
import { COLORS, SPACING } from '../../../constants/theme';

/**
 * Trip ID + status chip, big title and description (Figma "Trip Header").
 *
 * @param {string} tripId
 * @param {{label: string, tone: string}} chip
 * @param {string} title
 * @param {string} description
 */
const TripHeader = ({ tripId, chip, title, description }) => (
  <View style={styles.header}>
    <View style={styles.top}>
      <AppText variant="footnoteSemiBold" color={COLORS.textSecondary}>
        {tripId}
      </AppText>
      <StatusChip label={chip.label} tone={chip.tone} />
    </View>
    <AppText variant="title1" accessibilityRole="header">
      {title}
    </AppText>
    {description ? (
      <AppText variant="subheadline" color={COLORS.textSecondary}>
        {description}
      </AppText>
    ) : null}
  </View>
);

const styles = StyleSheet.create({
  header: {
    gap: SPACING.sm,
  },
  top: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
});

export default memo(TripHeader);

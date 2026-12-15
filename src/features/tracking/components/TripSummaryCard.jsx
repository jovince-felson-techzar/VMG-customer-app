import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import AppText from '../../../components/ui/AppText';
import DetailColumns from './DetailColumns';
import { orEmpty } from '../../../utils/format';
import {
  BORDER_WIDTH,
  COLORS,
  CONTROL_SIZES,
  RADIUS,
  SPACING,
} from '../../../constants/theme';

/**
 * Grey card: "Taiping ●——● Shah Alam" and Pickup · Load · Price.
 *
 * @param {object}  trip         - { fromCity, toCity, pickupTime, load, price }
 * @param {boolean} pricePending - price not confirmed yet (orange "Pending")
 */
const TripSummaryCard = ({ trip, pricePending = false }) => (
  <View style={styles.card}>
    <View style={styles.route}>
      <View style={[styles.dot, styles.dotHollow]} />
      <AppText variant="subheadlineSemiBold">{trip.fromCity}</AppText>
      <View style={styles.line} />
      <View style={[styles.dot, styles.dotFilled]} />
      <AppText variant="subheadlineSemiBold">{trip.toCity}</AppText>
    </View>
    <View style={styles.separator} />
    <DetailColumns
      items={[
        { label: 'Pickup', value: orEmpty(trip.pickupTime) },
        { label: 'Load', value: orEmpty(trip.load) },
        pricePending
          ? { label: 'Price', value: 'Pending', color: COLORS.warningText }
          : { label: 'Price', value: orEmpty(trip.price) },
      ]}
    />
  </View>
);

const styles = StyleSheet.create({
  card: {
    gap: SPACING.xl,
    padding: SPACING.s16,
    borderRadius: RADIUS.xxl,
    backgroundColor: COLORS.fieldBackground,
  },
  route: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.lg,
  },
  dot: {
    width: CONTROL_SIZES.summaryDot,
    height: CONTROL_SIZES.summaryDot,
    borderRadius: RADIUS.full,
  },
  dotHollow: {
    borderWidth: BORDER_WIDTH.summaryDot,
    borderColor: COLORS.primary,
    backgroundColor: COLORS.white,
  },
  dotFilled: {
    backgroundColor: COLORS.primary,
  },
  line: {
    flex: 1,
    height: CONTROL_SIZES.summaryLine,
    backgroundColor: COLORS.radioBorder,
  },
  separator: {
    height: BORDER_WIDTH.hairline,
    backgroundColor: COLORS.separator,
  },
});

export default memo(TripSummaryCard);

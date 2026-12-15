import React, { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import AppText from '../../../components/ui/AppText';
import IconBox from '../../../components/ui/IconBox';
import StatusChip from '../../../components/ui/StatusChip';
import { getTripStatus } from '../tripStatus';
import {
  BORDER_WIDTH,
  COLORS,
  CONTROL_SIZES,
  ICON_SIZES,
  OPACITY,
  RADIUS,
  SHADOWS,
  SPACING,
} from '../../../constants/theme';
import { CalendarSmallIcon, TruckSmallIcon } from '../../../assets/icons';

const DASHES = Array.from({ length: CONTROL_SIZES.routeDash.count });

/** Hollow dot – dashes – filled dot, linking pickup and drop-off. */
const RouteRail = () => (
  <View style={styles.rail}>
    <View style={[styles.dot, styles.dotHollow]} />
    {DASHES.map((_, index) => (
      <View key={index} style={styles.dash} />
    ))}
    <View style={[styles.dot, styles.dotFilled]} />
  </View>
);

const Stop = ({ city, address }) => (
  <View style={styles.stop}>
    <AppText variant="headline">{city}</AppText>
    <AppText variant="footnote" color={COLORS.textSecondary}>
      {address}
    </AppText>
  </View>
);

const Meta = ({ Icon, text }) => (
  <View style={styles.metaItem}>
    <IconBox Icon={Icon} size={ICON_SIZES.sm} />
    <AppText variant="footnote" color={COLORS.textSecondary}>
      {text}
    </AppText>
  </View>
);

/**
 * Trip summary card for Home and the Trips list (Figma "Trip Card").
 *
 * @param {object}   trip    - { id, code, status, from: {city, address}, to, date, load } (toTripCard in tripStatus.js)
 * @param {Function} onPress
 */
const TripCard = ({ trip, onPress }) => {
  const status = getTripStatus(trip.status);

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${trip.code}, ${status.label}, ${trip.from.city} to ${trip.to.city}`}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <View style={styles.top}>
        <AppText variant="footnoteSemiBold" color={COLORS.textSecondary}>
          {trip.code}
        </AppText>
        <StatusChip label={status.label} tone={status.tone} />
      </View>

      <View style={styles.route}>
        <RouteRail />
        <View style={styles.stops}>
          <Stop {...trip.from} />
          <Stop {...trip.to} />
        </View>
      </View>

      <View style={styles.separator} />

      <View style={styles.meta}>
        <Meta Icon={CalendarSmallIcon} text={trip.date} />
        <Meta Icon={TruckSmallIcon} text={trip.load} />
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    gap: SPACING.xxl,
    padding: SPACING.s16,
    borderWidth: BORDER_WIDTH.thin,
    borderColor: COLORS.borderLight,
    borderRadius: RADIUS.xxl,
    backgroundColor: COLORS.white,
    boxShadow: SHADOWS.card,
  },
  pressed: {
    opacity: OPACITY.dimmed,
  },
  top: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  route: {
    flexDirection: 'row',
    gap: SPACING.xl,
  },
  rail: {
    alignItems: 'center',
    gap: SPACING.xs,
    paddingTop: SPACING.xs,
  },
  dot: {
    width: CONTROL_SIZES.routeDot,
    height: CONTROL_SIZES.routeDot,
    borderRadius: RADIUS.full,
  },
  dotHollow: {
    borderWidth: BORDER_WIDTH.routeDot,
    borderColor: COLORS.primary,
    backgroundColor: COLORS.white,
  },
  dotFilled: {
    backgroundColor: COLORS.primary,
  },
  dash: {
    width: CONTROL_SIZES.routeDash.width,
    height: CONTROL_SIZES.routeDash.height,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.radioBorder,
  },
  stops: {
    flex: 1,
    gap: SPACING.xxl,
  },
  stop: {
    gap: SPACING.xxs,
  },
  separator: {
    height: BORDER_WIDTH.hairline,
    backgroundColor: COLORS.textBody,
  },
  meta: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    columnGap: SPACING.s16,
    rowGap: SPACING.xs,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
});

export default memo(TripCard);

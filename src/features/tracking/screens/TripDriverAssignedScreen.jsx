import React from 'react';
import { Linking, StyleSheet, View } from 'react-native';
import ScreenLayout from '../../../components/layout/ScreenLayout';
import AppText from '../../../components/ui/AppText';
import Button from '../../../components/ui/Button';
import StatusChip from '../../../components/ui/StatusChip';
import Timeline from '../../../components/ui/Timeline';
import TripHeader from '../components/TripHeader';
import TripLoadState from '../components/TripLoadState';
import { useTrip } from '../hooks';
import { formatPrice, getTripStatus, toTimeline } from '../../orders/tripStatus';
import { VMG_CONTACT } from '../../support/mockData';
import { orEmpty } from '../../../utils/format';
import { COLORS, CONTROL_SIZES, RADIUS, SPACING } from '../../../constants/theme';
import { TripStepCheckIcon } from '../../../assets/icons';

// CONFIRMED = price set, driver not assigned yet; ASSIGNED = waiting for the driver to accept.
const HEADERS = {
  CONFIRMED: {
    title: 'Assigning your driver',
    description:
      'Your price is confirmed. Our planner is assigning a driver and truck for this trip.',
  },
  ASSIGNED: {
    title: 'Waiting for driver to confirm',
    description:
      'Your price is confirmed and a driver has been assigned. You will get the driver and truck details once they accept.',
  },
};

/**
 * Trip – price confirmed / driver assigned, waiting for the driver to confirm.
 * Params: `bookingId`, `tripId` (booking code).
 */
const TripDriverAssignedScreen = ({ navigation, route }) => {
  const { bookingId } = route.params ?? {};
  const { trip, error, reload } = useTrip(bookingId);

  const navBar = { title: 'Trip details', backLabel: 'Trips', onBack: navigation.goBack };
  if (!trip) {
    return (
      <ScreenLayout navBar={navBar} contentStyle={styles.content}>
        <TripLoadState error={error} onRetry={reload} />
      </ScreenLayout>
    );
  }

  const status = getTripStatus(trip.status);
  const header = HEADERS[trip.status] ?? HEADERS.ASSIGNED;

  return (
    <ScreenLayout
      navBar={navBar}
      contentStyle={styles.content}
      footer={
        <Button
          variant="secondary"
          title="Contact planner"
          onPress={() => Linking.openURL(`tel:${VMG_CONTACT.phone.replace(/[^\d+]/g, '')}`)}
        />
      }
    >
      <TripHeader
        tripId={trip.bookingCode}
        chip={{ label: status.label, tone: status.tone }}
        title={header.title}
        description={header.description}
      />

      <View style={styles.priceCard}>
        <View style={styles.priceRow}>
          <View style={styles.priceTexts}>
            <AppText variant="footnote" color={COLORS.primary}>
              Confirmed trip price
            </AppText>
            <AppText variant="title1" color={COLORS.primary}>
              {orEmpty(formatPrice(trip.pricing?.price, trip.pricing?.currency))}
            </AppText>
          </View>
          <StatusChip label="Confirmed" tone="green" />
        </View>
        <AppText variant="footnote" color={COLORS.primary}>
          {trip.tripTypeLabel ? `${trip.tripTypeLabel} · ${trip.billing.label}` : trip.billing.label}
        </AppText>
      </View>

      <Timeline
        steps={toTimeline(trip)}
        lineHeight={CONTROL_SIZES.tripTimelineLine}
        CheckIcon={TripStepCheckIcon}
      />
    </ScreenLayout>
  );
};

const styles = StyleSheet.create({
  content: {
    gap: SPACING.s20,
    paddingTop: SPACING.md,
  },
  priceCard: {
    gap: SPACING.xs,
    padding: SPACING.s16,
    borderRadius: RADIUS.xxl,
    backgroundColor: COLORS.primaryTint,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.md,
  },
  priceTexts: {
    gap: SPACING.xxs,
  },
});

export default TripDriverAssignedScreen;

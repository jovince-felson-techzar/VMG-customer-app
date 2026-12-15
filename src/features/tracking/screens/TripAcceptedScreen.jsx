import React from 'react';
import { StyleSheet, View } from 'react-native';
import ScreenLayout from '../../../components/layout/ScreenLayout';
import AppText from '../../../components/ui/AppText';
import Button from '../../../components/ui/Button';
import IconCircle from '../../../components/ui/IconCircle';
import PersonCard from '../components/PersonCard';
import TripHeader from '../components/TripHeader';
import TripLoadState from '../components/TripLoadState';
import TripSummaryCard from '../components/TripSummaryCard';
import { useTrip } from '../hooks';
import {
  formatShortDateTime,
  getTripStatus,
  toDriverPerson,
  toTripSummary,
} from '../../orders/tripStatus';
import { orEmpty } from '../../../utils/format';
import { AVATAR_SIZES, COLORS, RADIUS, SPACING } from '../../../constants/theme';
import { TripAcceptedCheckIcon } from '../../../assets/icons';

// "Track trip" only while the trip is still running (this screen is also
// opened from a completed trip's "Driver & truck" link).
const TRACKABLE = ['ACCEPTED', 'IN_TRANSIT'];

/**
 * Trip – accepted by the driver (driver & truck details).
 * Params: `bookingId`, `tripId` (booking code).
 */
const TripAcceptedScreen = ({ navigation, route }) => {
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
  const driver = toDriverPerson(trip.driver);
  const firstName = trip.driver?.name?.split(/\s+/)[0] ?? 'The driver';
  const acceptedAt = formatShortDateTime(trip.dates?.acceptedAt);

  return (
    <ScreenLayout
      navBar={navBar}
      contentStyle={styles.content}
      footer={
        TRACKABLE.includes(trip.status) ? (
          <Button
            title="Track trip"
            onPress={() =>
              navigation.navigate('LiveTracking', { bookingId: trip.id, tripId: trip.bookingCode })
            }
          />
        ) : undefined
      }
    >
      {acceptedAt ? (
        <View style={styles.banner}>
          <IconCircle Icon={TripAcceptedCheckIcon} size={AVATAR_SIZES.iconSm} backgroundColor={COLORS.success} />
          <View style={styles.bannerTexts}>
            <AppText variant="headline" color={COLORS.successText}>
              Trip accepted
            </AppText>
            <AppText variant="footnote" color={COLORS.successText}>
              {`${firstName} confirmed your trip on ${acceptedAt}.`}
            </AppText>
          </View>
        </View>
      ) : null}

      <TripHeader
        tripId={trip.bookingCode}
        chip={{ label: status.label, tone: status.tone }}
        title="Your driver is set"
      />
      <PersonCard
        person={driver}
        details={[
          { label: 'Truck number', value: orEmpty(trip.truckNo) },
          { label: 'Contact', value: orEmpty(trip.driver?.phone) },
        ]}
      />
      <TripSummaryCard trip={toTripSummary(trip)} />
    </ScreenLayout>
  );
};

const styles = StyleSheet.create({
  content: {
    gap: SPACING.s20,
    paddingTop: SPACING.md,
  },
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xl,
    padding: SPACING.xxl,
    borderRadius: RADIUS.xl,
    backgroundColor: COLORS.successTint,
  },
  bannerTexts: {
    flex: 1,
    gap: SPACING.xxs,
  },
});

export default TripAcceptedScreen;

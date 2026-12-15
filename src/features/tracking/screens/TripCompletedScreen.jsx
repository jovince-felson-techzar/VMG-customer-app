import React from 'react';
import { StyleSheet } from 'react-native';
import ScreenLayout from '../../../components/layout/ScreenLayout';
import Button from '../../../components/ui/Button';
import GroupedList from '../../../components/ui/GroupedList';
import LinkRow from '../../../components/ui/LinkRow';
import TripHeader from '../components/TripHeader';
import TripLoadState from '../components/TripLoadState';
import TripSummaryCard from '../components/TripSummaryCard';
import { useTrip } from '../hooks';
import { formatShortDateTime, getTripStatus, toTripSummary } from '../../orders/tripStatus';
import { orEmpty } from '../../../utils/format';
import { SIZES, SPACING } from '../../../constants/theme';
import { TripLinkDriverIcon, TripLinkSupportIcon } from '../../../assets/icons';

/**
 * Trip – completed (POD verified).
 * Pickup / drop photos, the POD file and the invoice link are not shown:
 * the backend has no photo, POD or invoice API yet.
 * Params: `bookingId`, `tripId` (booking code).
 */
const TripCompletedScreen = ({ navigation, route }) => {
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
  const completedAt = formatShortDateTime(trip.dates?.completedAt);
  const params = { bookingId: trip.id, tripId: trip.bookingCode };

  return (
    <ScreenLayout
      navBar={navBar}
      contentStyle={styles.content}
      footer={<Button title="Book again" onPress={() => navigation.navigate('NewBooking')} />}
    >
      <TripHeader
        tripId={trip.bookingCode}
        chip={{ label: status.label, tone: status.tone }}
        title="Trip completed"
        description={
          completedAt
            ? `POD verified by VMG on ${completedAt}. This trip is now ready for invoicing.`
            : 'POD verified by VMG. This trip is now ready for invoicing.'
        }
      />

      <TripSummaryCard trip={toTripSummary(trip)} />

      <GroupedList separatorInset={SIZES.linkSeparatorInset}>
        <LinkRow
          Icon={TripLinkDriverIcon}
          title="Driver & truck"
          subtitle={`${orEmpty(trip.driver?.name)} · ${orEmpty(trip.truckNo)}`}
          onPress={() => navigation.navigate('TripAccepted', params)}
        />
        <LinkRow
          Icon={TripLinkSupportIcon}
          title="Need help with this trip?"
          subtitle="Raise a ticket"
          onPress={() => navigation.navigate('RaiseTicket', { tripId: trip.bookingCode })}
        />
      </GroupedList>
    </ScreenLayout>
  );
};

const styles = StyleSheet.create({
  content: {
    gap: SPACING.s16,
    paddingTop: SPACING.md,
  },
});

export default TripCompletedScreen;

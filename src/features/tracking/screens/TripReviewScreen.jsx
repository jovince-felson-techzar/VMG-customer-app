import React, { useCallback, useState } from 'react';
import { Alert, StyleSheet } from 'react-native';
import ScreenLayout from '../../../components/layout/ScreenLayout';
import Button from '../../../components/ui/Button';
import Timeline from '../../../components/ui/Timeline';
import TripHeader from '../components/TripHeader';
import TripLoadState from '../components/TripLoadState';
import TripSummaryCard from '../components/TripSummaryCard';
import { useTrip } from '../hooks';
import { getTripStatus, toTimeline, toTripSummary } from '../../orders/tripStatus';
import {
  bookingStore,
  bookingToDraft,
  getBookingErrorMessage,
} from '../../orders/bookingStore';
import { orderService } from '../../../services';
import { CONTROL_SIZES, SPACING } from '../../../constants/theme';
import { TripStepCheckIcon } from '../../../assets/icons';

// Header text per status. This screen also shows cancelled / rejected bookings.
const HEADERS = {
  PENDING_REVIEW: {
    title: 'Planner is reviewing',
    description:
      'We are checking your booking details and confirming the price. Expect a call from our planner shortly.',
  },
  CANCELLED: { title: 'Booking cancelled' },
  REJECTED: { title: 'Booking rejected' },
};

/**
 * Trip – under review (planner checking the booking), or cancelled / rejected.
 * Params: `bookingId`, `tripId` (booking code).
 */
const TripReviewScreen = ({ navigation, route }) => {
  const { bookingId, tripId } = route.params ?? {};
  const { trip, error, reload } = useTrip(bookingId);
  const [cancelling, setCancelling] = useState(false);

  const cancel = useCallback(async () => {
    setCancelling(true);
    try {
      await orderService.cancel(bookingId);
      await reload(); // now shows "Booking cancelled"
    } catch (cancelError) {
      Alert.alert("Couldn't cancel booking", getBookingErrorMessage(cancelError));
      reload(); // the planner may have moved it on meanwhile
    } finally {
      setCancelling(false);
    }
  }, [bookingId, reload]);

  const confirmCancel = useCallback(
    () =>
      Alert.alert('Cancel request?', `Booking ${trip?.bookingCode ?? tripId} will be cancelled.`, [
        { text: 'Keep request', style: 'cancel' },
        { text: 'Cancel request', style: 'destructive', onPress: cancel },
      ]),
    [cancel, trip, tripId],
  );

  // Only while the planner has not reviewed it (the backend refuses later edits).
  const edit = useCallback(() => {
    bookingStore.set(bookingToDraft(trip));
    navigation.navigate('NewBooking');
  }, [navigation, trip]);

  const navBar = { title: 'Trip details', backLabel: 'Trips', onBack: navigation.goBack };
  if (!trip) {
    return (
      <ScreenLayout navBar={navBar} contentStyle={styles.content}>
        <TripLoadState error={error} onRetry={reload} />
      </ScreenLayout>
    );
  }

  const status = getTripStatus(trip.status);
  const header = HEADERS[trip.status] ?? { title: trip.statusLabel ?? status.label };
  const reason = trip.status === 'CANCELLED' ? trip.cancelReason : trip.status === 'REJECTED' ? trip.rejectionReason : null;
  const summary = toTripSummary(trip);
  const isPending = trip.status === 'PENDING_REVIEW';

  return (
    <ScreenLayout
      navBar={navBar}
      contentStyle={styles.content}
      footer={
        isPending ? (
          <>
            <Button title="Edit booking" onPress={edit} disabled={cancelling} />
            <Button
              variant="secondary"
              title={cancelling ? 'Cancelling…' : 'Cancel request'}
              onPress={confirmCancel}
              disabled={cancelling}
            />
          </>
        ) : undefined
      }
    >
      <TripHeader
        tripId={trip.bookingCode}
        chip={{ label: status.label, tone: status.tone }}
        title={header.title}
        description={reason ?? header.description}
      />
      <TripSummaryCard trip={summary} pricePending={isPending && !summary.price} />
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
});

export default TripReviewScreen;

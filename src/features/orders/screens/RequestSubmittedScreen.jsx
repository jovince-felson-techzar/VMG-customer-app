import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import ScreenLayout from '../../../components/layout/ScreenLayout';
import AppText from '../../../components/ui/AppText';
import Button from '../../../components/ui/Button';
import NumberedSteps from '../../../components/ui/NumberedSteps';
import SuccessBadge from '../../../components/ui/SuccessBadge';
import { bookingStore } from '../bookingStore';
import { COLORS, RADIUS, SPACING } from '../../../constants/theme';

const NEXT_STEPS = [
  {
    title: 'Planner review',
    description: 'We verify your details, confirm the price and set the trip type.',
  },
  { title: 'Driver & truck assigned', description: 'A planner assigns a driver and truck.' },
  {
    title: 'Trip accepted',
    description: 'You get the driver and truck details once the driver confirms.',
  },
];

/**
 * Booking – Request submitted confirmation.
 * Params from POST /bookings/me: `bookingId` (number) and `bookingCode` (e.g. "TRP-00001").
 * "Track request" opens the booking's detail (TripReview).
 */
const RequestSubmittedScreen = ({ navigation, route }) => {
  const { bookingId, bookingCode } = route.params ?? {};

  // The booking is sent – start the next one from a fresh draft.
  useEffect(() => {
    bookingStore.reset();
  }, []);

  return (
    <ScreenLayout
      contentStyle={styles.content}
      footer={
        <>
          <Button
            title="Track request"
            onPress={() =>
              bookingId
                ? navigation.replace('TripReview', { bookingId, tripId: bookingCode })
                : navigation.popTo('MainTabs', { tab: 'trips', at: Date.now() })
            }
          />
          <Button
            variant="secondary"
            title="Back to home"
            onPress={() => navigation.popTo('MainTabs', { tab: 'home', at: Date.now() })}
          />
        </>
      }
    >
      <SuccessBadge />
      <View style={styles.badgeSpacer} />
      <AppText variant="title1" style={styles.center} accessibilityRole="header">
        Request submitted
      </AppText>
      <AppText variant="body" color={COLORS.textSecondary} style={styles.center}>
        {bookingCode
          ? `Booking ${bookingCode} has been sent to our planner.`
          : 'Your booking has been sent to our planner.'}
      </AppText>
      <View style={styles.textSpacer} />

      <View style={styles.nextCard}>
        <AppText variant="headline">What happens next</AppText>
        <NumberedSteps steps={NEXT_STEPS} current={0} />
      </View>
    </ScreenLayout>
  );
};

const styles = StyleSheet.create({
  content: {
    alignItems: 'center',
    gap: SPACING.xxl,
    paddingTop: SPACING.s40,
  },
  badgeSpacer: {
    height: SPACING.sm,
  },
  textSpacer: {
    height: SPACING.lg,
  },
  center: {
    textAlign: 'center',
  },
  nextCard: {
    alignSelf: 'stretch',
    gap: SPACING.xxl,
    padding: SPACING.s16,
    borderRadius: RADIUS.xxl,
    backgroundColor: COLORS.fieldBackground,
  },
});

export default RequestSubmittedScreen;

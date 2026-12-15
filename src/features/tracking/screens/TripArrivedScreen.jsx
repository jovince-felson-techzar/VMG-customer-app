import React from 'react';
import { StyleSheet, View } from 'react-native';
import ScreenLayout from '../../../components/layout/ScreenLayout';
import AppText from '../../../components/ui/AppText';
import Button from '../../../components/ui/Button';
import IconBox from '../../../components/ui/IconBox';
import Timeline from '../../../components/ui/Timeline';
import TripHeader from '../components/TripHeader';
import TripLoadState from '../components/TripLoadState';
import { useTrip } from '../hooks';
import { formatShortDateTime, getTripStatus, toTimeline } from '../../orders/tripStatus';
import { COLORS, CONTROL_SIZES, ICON_SIZES, RADIUS, SPACING } from '../../../constants/theme';
import { TripDocumentIcon, TripStepCheckIcon } from '../../../assets/icons';

/**
 * Trip – delivered, waiting for the proof of delivery (backend DELIVERED).
 * The drop photo is not shown: the backend has no photo API yet.
 * Params: `bookingId`, `tripId` (booking code).
 */
const TripArrivedScreen = ({ navigation, route }) => {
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
  const deliveredAt = formatShortDateTime(trip.dates?.deliveredAt);

  return (
    <ScreenLayout
      navBar={navBar}
      contentStyle={styles.content}
      footer={
        <Button
          variant="secondary"
          title="Report an issue"
          onPress={() => navigation.navigate('RaiseTicket', { tripId: trip.bookingCode })}
        />
      }
    >
      <TripHeader
        tripId={trip.bookingCode}
        chip={{ label: status.label, tone: status.tone }}
        title="Arrived at destination"
        description={
          deliveredAt
            ? `All drop-offs were completed on ${deliveredAt}.`
            : 'All drop-offs are completed.'
        }
      />

      <View style={styles.note}>
        <IconBox Icon={TripDocumentIcon} size={ICON_SIZES.default} />
        <View style={styles.noteTexts}>
          <AppText variant="subheadlineSemiBold" color={COLORS.primary}>
            Sign the POD after unloading
          </AppText>
          <AppText variant="footnote" color={COLORS.primary}>
            Check the goods, then sign and hand the proof of delivery to the driver. You will
            receive the softcopy once it is uploaded.
          </AppText>
        </View>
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
    gap: SPACING.s16,
    paddingTop: SPACING.md,
  },
  note: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: SPACING.xl,
    padding: SPACING.xxl,
    borderRadius: RADIUS.xl,
    backgroundColor: COLORS.primaryTint,
  },
  noteTexts: {
    flex: 1,
    gap: SPACING.xxs,
  },
});

export default TripArrivedScreen;

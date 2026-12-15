import React from 'react';
import { Pressable, ScrollView, StatusBar, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import NavBar from '../../../components/layout/NavBar';
import AppText from '../../../components/ui/AppText';
import IconBox from '../../../components/ui/IconBox';
import SegmentedProgress from '../../../components/ui/SegmentedProgress';
import StatusChip from '../../../components/ui/StatusChip';
import PersonCard from '../components/PersonCard';
import TripLoadState from '../components/TripLoadState';
import { useTrip } from '../hooks';
import {
  formatShortDateTime,
  getTripStatus,
  titleCase,
  toDriverPerson,
} from '../../orders/tripStatus';
import {
  BORDER_WIDTH,
  COLORS,
  CONTROL_SIZES,
  ICON_SIZES,
  OPACITY,
  RADIUS,
  SHADOWS,
  SIZES,
  SPACING,
} from '../../../constants/theme';
import { TripAlertIcon } from '../../../assets/icons';
import MapRoute from '../../../assets/images/map-route.svg';

/*
 * The backend has no GPS / ETA / photos yet: the map stays the route
 * illustration (pickup + drop-off markers, no truck position), and the
 * "Pickup verified" photo row is hidden until that data exists.
 */
const MAP_MARKERS = {
  pickup: { left: '17.8%', top: '14.1%' },
  dropoff: { left: '62.3%', top: '43.4%' },
};
const STAGES = ['Confirmed', 'Picked up', 'In transit', 'Delivered'];
// Stage the trip is at (0-based) for each status that can show this screen.
const STAGE_BY_STATUS = { ACCEPTED: 1, IN_TRANSIT: 2, DELIVERED: 3, COMPLETED: 4 };

/**
 * Trip – live tracking (map + bottom sheet).
 * Params: `bookingId`, `tripId` (booking code).
 */
const LiveTrackingScreen = ({ navigation, route }) => {
  const { bookingId } = route.params ?? {};
  const insets = useSafeAreaInsets();
  const { trip, error, reload } = useTrip(bookingId);

  const status = trip ? getTripStatus(trip.status) : null;
  const currentStage = trip ? STAGE_BY_STATUS[trip.status] ?? 0 : 0;
  const destination = trip ? titleCase(trip.to?.city) : '';
  const startedAt = trip ? formatShortDateTime(trip.dates?.startedAt) : null;

  return (
    <View style={styles.screen}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />

      {/* Route illustration with pickup / drop-off markers (no GPS position yet) */}
      <View style={StyleSheet.absoluteFill} pointerEvents="none">
        <MapRoute width="100%" height="100%" preserveAspectRatio="none" />
        <View style={[styles.marker, styles.pickupMarker, MAP_MARKERS.pickup]} />
        <View style={[styles.marker, styles.dropoffMarker, MAP_MARKERS.dropoff]} />
      </View>

      <View style={{ paddingTop: insets.top }}>
        <NavBar title="Live tracking" backLabel="Trip" onBack={navigation.goBack} />
      </View>

      <View style={styles.flex} />

      <View style={[styles.sheet, { paddingBottom: Math.max(insets.bottom, SIZES.minBottomInset) }]}>
        <ScrollView
          bounces={false}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.sheetContent}
        >
          <View style={styles.grabber} />

          {trip ? (
            <>
              <View style={styles.titleRow}>
                <View style={styles.flex}>
                  <AppText variant="title3" accessibilityRole="header">
                    {trip.status === 'IN_TRANSIT' ? `On the way to ${destination}` : trip.statusLabel}
                  </AppText>
                  <AppText variant="subheadline" color={COLORS.textSecondary}>
                    {startedAt ? `Trip started ${startedAt}` : `${trip.bookingCode} · to ${destination}`}
                  </AppText>
                </View>
                <StatusChip label={status.label} tone={status.tone} />
              </View>

              <View style={styles.progress}>
                <SegmentedProgress done={currentStage} total={STAGES.length} />
                <View style={styles.stages}>
                  {STAGES.map((stage, index) => (
                    <AppText
                      key={stage}
                      variant="caption2"
                      color={index === currentStage ? COLORS.primary : COLORS.textTertiary}
                    >
                      {stage}
                    </AppText>
                  ))}
                </View>
              </View>

              <PersonCard person={toDriverPerson(trip.driver)} />
            </>
          ) : (
            <TripLoadState error={error} onRetry={reload} />
          )}

          <Pressable
            onPress={() => navigation.navigate('RaiseTicket', { tripId: trip?.bookingCode })}
            accessibilityRole="button"
            style={({ pressed }) => [styles.report, pressed && styles.pressed]}
          >
            <IconBox Icon={TripAlertIcon} size={ICON_SIZES.lg} />
            <AppText variant="subheadlineSemiBold" color={COLORS.danger}>
              Report an issue
            </AppText>
          </Pressable>
        </ScrollView>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.mapLand,
  },
  flex: {
    flex: 1,
  },
  marker: {
    position: 'absolute',
    width: CONTROL_SIZES.mapMarker,
    height: CONTROL_SIZES.mapMarker,
    borderRadius: RADIUS.full,
    borderWidth: BORDER_WIDTH.pin,
  },
  pickupMarker: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.white,
  },
  dropoffMarker: {
    borderColor: COLORS.white,
    backgroundColor: COLORS.primary,
  },
  sheet: {
    maxHeight: SIZES.trackingSheetMaxHeight,
    borderTopLeftRadius: RADIUS.xxxxl,
    borderTopRightRadius: RADIUS.xxxxl,
    backgroundColor: COLORS.white,
    boxShadow: SHADOWS.sheet,
  },
  sheetContent: {
    gap: SPACING.xxl,
    paddingTop: SPACING.lg,
    paddingHorizontal: SPACING.s20,
  },
  grabber: {
    alignSelf: 'center',
    width: CONTROL_SIZES.grabber.width,
    height: CONTROL_SIZES.grabber.height,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.radioBorder,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  progress: {
    gap: SPACING.xxl,
  },
  stages: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  pressed: {
    opacity: OPACITY.pressed,
  },
  report: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.sm,
    paddingTop: SPACING.xs,
  },
});

export default LiveTrackingScreen;

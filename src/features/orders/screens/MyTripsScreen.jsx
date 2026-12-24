import React, { useMemo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import ScreenLayout from '../../../components/layout/ScreenLayout';
import Loader from '../../../components/common/Loader';
import AppText from '../../../components/ui/AppText';
import Button from '../../../components/ui/Button';
import IconCircle from '../../../components/ui/IconCircle';
import SearchField from '../../../components/ui/SearchField';
import SegmentedControl from '../../../components/ui/SegmentedControl';
import TripCard from '../components/TripCard';
import { TRIP_FILTERS, toTripCard } from '../tripStatus';
import { useTrips } from '../hooks';
import { useOpenTrip } from '../../tracking/hooks';
import {
  AVATAR_SIZES,
  COLORS,
  ICON_SIZES,
  OPACITY,
  SPACING,
} from '../../../constants/theme';
import { TripsFilterIcon } from '../../../assets/icons';

const FILTER_LABELS = TRIP_FILTERS.map(filter => filter.label);

const EMPTY_TEXT = {
  active: 'No active trips. Trips you book will appear here.',
  pod: 'No trips waiting for proof of delivery.',
  completed: 'No completed trips yet.',
  cancelled: 'No cancelled or rejected bookings.',
};

const MyTripsScreen = () => {
  const openTrip = useOpenTrip();
  const [query, setQuery] = useState('');
  const [filterLabel, setFilterLabel] = useState(FILTER_LABELS[0]);
  const filterKey = TRIP_FILTERS.find(
    filter => filter.label === filterLabel,
  ).key;
  const search = query.trim();

  const { trips: bookings, error, reload } = useTrips(filterKey, search);
  const trips = useMemo(() => (bookings ?? []).map(toTripCard), [bookings]);

  const renderList = () => {
    if (error && !bookings) {
      return (
        <View style={styles.state}>
          <AppText
            variant="subheadline"
            color={COLORS.textSecondary}
            style={styles.center}
          >
            {error.response
              ? 'Your trips could not be loaded.'
              : "Can't reach the server. Check your internet connection."}
          </AppText>
          <Button variant="secondary" title="Try again" onPress={reload} />
        </View>
      );
    }
    if (!bookings) {
      return <Loader message="Loading trips" />;
    }
    if (!trips.length) {
      return (
        <AppText
          variant="subheadline"
          color={COLORS.textSecondary}
          style={[styles.center, styles.empty]}
        >
          {search ? 'No trips found' : EMPTY_TEXT[filterKey]}
        </AppText>
      );
    }
    return trips.map(trip => (
      <TripCard key={trip.id} trip={trip} onPress={() => openTrip(trip)} />
    ));
  };

  return (
    <ScreenLayout
      inTabs
      backgroundColor={COLORS.background}
      contentStyle={styles.content}
    >
      <View style={styles.titleRow}>
        <AppText variant="largeTitle" accessibilityRole="header">
          Trips
        </AppText>
        <Pressable
          hitSlop={SPACING.xs}
          accessibilityRole="button"
          accessibilityLabel="Filter trips"
          style={({ pressed }) => pressed && styles.pressed}
        >
          <IconCircle
            Icon={TripsFilterIcon}
            size={AVATAR_SIZES.sm}
            iconSize={ICON_SIZES.xl}
            backgroundColor={COLORS.fill}
          />
        </Pressable>
      </View>

      <SearchField
        value={query}
        onChangeText={setQuery}
        placeholder="Search trip ID or location"
      />
      <SegmentedControl
        options={FILTER_LABELS}
        value={filterLabel}
        onChange={setFilterLabel}
      />

      {renderList()}
    </ScreenLayout>
  );
};

const styles = StyleSheet.create({
  content: {
    gap: SPACING.xxl,
    paddingTop: SPACING.sm,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  pressed: {
    opacity: OPACITY.pressed,
  },
  state: {
    gap: SPACING.s16,
    paddingTop: SPACING.s24,
  },
  center: {
    textAlign: 'center',
  },
  empty: {
    paddingTop: SPACING.s24,
  },
});

export default MyTripsScreen;

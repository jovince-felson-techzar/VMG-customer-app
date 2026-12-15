import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import ScreenLayout from '../../../components/layout/ScreenLayout';
import { useSwitchTab } from '../../../components/layout/TabsContext';
import AppText from '../../../components/ui/AppText';
import IconCircle from '../../../components/ui/IconCircle';
import SectionTitle from '../../../components/ui/SectionTitle';
import BookTripCard from '../components/BookTripCard';
import StatTile from '../components/StatTile';
import TripCard from '../../orders/components/TripCard';
import { toTripCard } from '../../orders/tripStatus';
import { useOpenTrip } from '../../tracking/hooks';
import { useCustomer, useCustomerProfile } from '../../auth/hooks';
import { useCustomerHome } from '../hooks';
import { greeting, orEmpty } from '../../../utils/format';
import {
  AVATAR_SIZES,
  BORDER_WIDTH,
  COLORS,
  CONTROL_SIZES,
  ICON_SIZES,
  OPACITY,
  RADIUS,
  SPACING,
  TEXT_FIT,
} from '../../../constants/theme';
import { HomeBellIcon } from '../../../assets/icons';

// No notifications API yet, so no unread dot is shown.
const HAS_UNREAD_NOTIFICATIONS = false;

/** Home – approved account (tab). Name and data of the signed-in customer. */
const HomeScreen = ({ navigation }) => {
  const switchTab = useSwitchTab();
  const openTrip = useOpenTrip();
  const customer = useCustomer();
  useCustomerProfile(); // load the full profile now (booking needs the customer's address)

  // Stats + active trip from GET /bookings/me/home ("—" until loaded).
  // unpaidInvoices is always 0 in the backend until the invoices module exists.
  const { home, error } = useCustomerHome();
  const activeTrip = home?.activeTrip ? toTripCard(home.activeTrip) : null;
  const stats = [
    { label: 'Trips this month', value: orEmpty(home?.stats?.tripsThisMonth) },
    { label: 'Awaiting POD', value: orEmpty(home?.stats?.awaitingPod) },
    { label: 'Unpaid invoice', value: orEmpty(home?.stats?.unpaidInvoices) },
  ];

  return (
    <ScreenLayout inTabs backgroundColor={COLORS.background} contentStyle={styles.content}>
      <View style={styles.header}>
        <View style={styles.greeting}>
          <AppText variant="subheadline" color={COLORS.textSecondary}>
            {greeting()}
          </AppText>
          {/* Long names: max 2 lines, shrink a little, then "…" (full name read by screen readers). */}
          <AppText
            variant="largeTitle"
            accessibilityRole="header"
            accessibilityLabel={customer?.displayName}
            numberOfLines={TEXT_FIT.headerName.maxLines}
            ellipsizeMode="tail"
            adjustsFontSizeToFit
            minimumFontScale={TEXT_FIT.headerName.minScale}
          >
            {customer?.displayName}
          </AppText>
        </View>
        <Pressable
          onPress={() => navigation.navigate('Notifications')}
          accessibilityRole="button"
          accessibilityLabel={HAS_UNREAD_NOTIFICATIONS ? 'Notifications, unread' : 'Notifications'}
          style={({ pressed }) => pressed && styles.pressed}
        >
          <IconCircle
            Icon={HomeBellIcon}
            size={AVATAR_SIZES.md}
            iconSize={ICON_SIZES.default}
            backgroundColor={COLORS.white}
            style={styles.bell}
          />
          {HAS_UNREAD_NOTIFICATIONS ? <View style={styles.unreadDot} /> : null}
        </Pressable>
      </View>

      <BookTripCard onBook={() => navigation.navigate('NewBooking')} />

      <View style={styles.stats}>
        {stats.map(stat => (
          <StatTile key={stat.label} value={stat.value} label={stat.label} />
        ))}
      </View>

      <SectionTitle title="Active trip" actionLabel="See all" onAction={() => switchTab('trips')} />
      {activeTrip ? (
        <TripCard trip={activeTrip} onPress={() => openTrip(activeTrip)} />
      ) : home ? (
        <AppText variant="subheadline" color={COLORS.textSecondary} style={styles.empty}>
          No active trip. Book a trip to get started.
        </AppText>
      ) : error ? (
        <AppText variant="subheadline" color={COLORS.textSecondary} style={styles.empty}>
          {error.response
            ? 'Your trips could not be loaded.'
            : "Can't reach the server. Check your internet connection."}
        </AppText>
      ) : null}
    </ScreenLayout>
  );
};

const styles = StyleSheet.create({
  content: {
    gap: SPACING.s24,
    paddingTop: SPACING.sm,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start', // bell stays at the top, next to the greeting, for any name length
    justifyContent: 'space-between',
    gap: SPACING.lg, // name text never runs under the bell
  },
  greeting: {
    flex: 1,
    minWidth: 0, // let the name shrink / wrap instead of pushing the bell off screen
    gap: SPACING.xxs,
  },
  pressed: {
    opacity: OPACITY.pressed,
  },
  bell: {
    borderWidth: BORDER_WIDTH.thin,
    borderColor: COLORS.borderLight,
  },
  unreadDot: {
    position: 'absolute',
    top: SPACING.md,
    right: SPACING.md,
    width: CONTROL_SIZES.notificationDot,
    height: CONTROL_SIZES.notificationDot,
    borderRadius: RADIUS.full,
    borderWidth: BORDER_WIDTH.thick,
    borderColor: COLORS.white,
    backgroundColor: COLORS.danger,
  },
  stats: {
    flexDirection: 'row',
    gap: SPACING.lg,
  },
  empty: {
    textAlign: 'center',
  },
});

export default HomeScreen;

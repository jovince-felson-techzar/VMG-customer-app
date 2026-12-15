import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Alert, Pressable, StyleSheet, View } from 'react-native';
import ScreenLayout from '../../../components/layout/ScreenLayout';
import ActionSheet from '../../../components/ui/ActionSheet';
import AppText from '../../../components/ui/AppText';
import Button from '../../../components/ui/Button';
import IconBox from '../../../components/ui/IconBox';
import IconCircle from '../../../components/ui/IconCircle';
import SectionHeader from '../../../components/ui/SectionHeader';
import SegmentedControl from '../../../components/ui/SegmentedControl';
import SelectSheet from '../../../components/ui/SelectSheet';
import Stepper from '../../../components/ui/Stepper';
import RouteCard from '../components/RouteCard';
import { useBookingDraft, useBookingOptions } from '../hooks';
import {
  addRoute,
  bookingStore,
  duplicateRoute,
  fitDraftToOptions,
  getBookableSchedule,
  getCustomerPlace,
  moveStopUp,
  removeRoute,
  removeStop,
  reverseRoute,
  setStopPlace,
  validateDraft,
} from '../bookingStore';
import { formatLoadingAt } from '../mockData';
import { useCustomerProfile } from '../../auth/hooks';
import {
  AVATAR_SIZES,
  BORDER_WIDTH,
  COLORS,
  ICON_SIZES,
  OPACITY,
  RADIUS,
  SIZES,
  SPACING,
} from '../../../constants/theme';
import {
  BookingCalendarIcon,
  BookingDuplicateIcon,
  BookingEditIcon,
  BookingRemoveRouteIcon,
  BookingReverseIcon,
  ChevronIcon,
  PlusIcon,
} from '../../../assets/icons';

const plural = (count, word) => `${count} ${word}${count === 1 ? '' : 's'}`;

/** "Shah Alam → Klang · 3 stops" */
const routeTitle = route => {
  const city = stop => stop?.city ?? '';
  const stops = route.pickups.length + route.dropoffs.length;
  return `${city(route.pickups[0])} → ${city(route.dropoffs[route.dropoffs.length - 1])} · ${plural(stops, 'stop')}`;
};

/** Load row: label + value on the left, stepper on the right. */
const LoadStepperRow = ({ label, value, unit, onChange, min, max }) => (
  <View style={styles.loadRow}>
    <View style={styles.loadTexts}>
      <AppText variant="caption1" color={COLORS.textSecondary}>
        {label}
      </AppText>
      <AppText variant="headline">{`${value} ${unit}`}</AppText>
    </View>
    <Stepper value={value} onChange={onChange} min={min} max={max} label={label} />
  </View>
);

/** Booking – New booking (schedule, routes and load). */
const NewBookingScreen = ({ navigation }) => {
  const draft = useBookingDraft();
  const { profile } = useCustomerProfile();
  const { options } = useBookingOptions();
  const { limits, goodsTypes } = options;
  const blocked = options.canBook === false; // account not approved / inactive
  const isEditing = !!draft.editingId; // editing an existing booking (bookingToDraft)
  const scheduleLabel = formatLoadingAt(draft.loadingAt);
  const [scheduleOpen, setScheduleOpen] = useState(false);

  // Bookable slots; an edited booking's own time is listed too when it is not a standard slot.
  const scheduleOptions = useMemo(() => {
    const slots = getBookableSchedule(limits);
    if (!isEditing) {
      return slots;
    }
    const current = { label: formatLoadingAt(draft.loadingAt), loadingAt: draft.loadingAt };
    const tooSoon = new Date(draft.loadingAt).getTime() < Date.now() + limits.minLeadMinutes * 60000;
    if (tooSoon || slots.some(slot => slot.label === current.label)) {
      return slots;
    }
    return [...slots, current].sort((a, b) => new Date(a.loadingAt) - new Date(b.loadingAt));
  }, [draft.loadingAt, isEditing, limits]);

  // Leaving an edit (Cancel / hardware back) drops it, so "Book a trip" starts fresh.
  useEffect(
    () => () => {
      if (bookingStore.get().editingId) {
        bookingStore.reset();
      }
    },
    [],
  );

  // Options loaded: keep the draft inside the backend's goods types and limits.
  useEffect(() => {
    bookingStore.update(d => fitDraftToOptions(d, options));
  }, [options]);

  // Goods type: the draft keeps the value ("PALLET"), the control shows the label ("Pallet").
  const goodsTypeLabel = goodsTypes.find(type => type.value === draft.goodsType)?.label;

  // Profile loaded after the draft was made: start the first route at the customer's address.
  const firstRoute = draft.routes[0];
  useEffect(() => {
    const place = getCustomerPlace();
    if (place && firstRoute && firstRoute.pickups.length === 0) {
      bookingStore.update(d => setStopPlace(d, { routeId: firstRoute.id, kind: 'pickups', place }));
    }
  }, [profile, firstRoute]);
  const [menuRouteId, setMenuRouteId] = useState(null);
  const [reorderRouteId, setReorderRouteId] = useState(null);

  const stopCount = draft.routes.reduce(
    (total, route) => total + route.pickups.length + route.dropoffs.length,
    0,
  );
  const menuIndex = draft.routes.findIndex(route => route.id === menuRouteId);
  const menuRoute = draft.routes[menuIndex];

  const update = bookingStore.update;
  const set = useCallback(key => value => update(d => ({ ...d, [key]: value })), [update]);

  const cancel = useCallback(() => {
    bookingStore.reset();
    navigation.goBack();
  }, [navigation]);

  const chooseLocation = useCallback(
    params => navigation.navigate('ChooseLocation', params),
    [navigation],
  );

  const canAddRoute = draft.routes.length < limits.maxRoutes;

  // Check everything the backend checks before showing the Review screen.
  const review = () => {
    const errors = validateDraft(draft, options);
    if (errors.length) {
      Alert.alert('Check your booking', errors.join('\n'));
      return;
    }
    navigation.navigate('ReviewBooking');
  };

  const routeActions = menuRoute
    ? [
        {
          key: 'edit',
          label: reorderRouteId === menuRoute.id ? 'Done editing stops' : 'Edit route stops',
          Icon: BookingEditIcon,
          onPress: () => setReorderRouteId(id => (id === menuRoute.id ? null : menuRoute.id)),
        },
        ...(canAddRoute
          ? [
              {
                key: 'duplicate',
                label: 'Duplicate route',
                Icon: BookingDuplicateIcon,
                onPress: () => update(d => duplicateRoute(d, menuRoute.id)),
              },
            ]
          : []),
        {
          key: 'reverse',
          label: 'Reverse direction',
          Icon: BookingReverseIcon,
          onPress: () => update(d => reverseRoute(d, menuRoute.id)),
        },
        // a booking needs at least one route
        ...(draft.routes.length > 1
          ? [
              {
                key: 'remove',
                label: 'Remove route',
                Icon: BookingRemoveRouteIcon,
                destructive: true,
                onPress: () => update(d => removeRoute(d, menuRoute.id)),
              },
            ]
          : []),
      ]
    : [];

  return (
    <ScreenLayout
      navBar={{ title: isEditing ? 'Edit booking' : 'New booking', backLabel: 'Cancel', onBack: cancel }}
      contentStyle={styles.content}
      footerTopPadding={SPACING.md}
      footer={<Button title="Review booking" onPress={review} disabled={blocked} />}
    >
      {blocked ? (
        <View style={styles.blockedNote}>
          <AppText variant="footnote" color={COLORS.primary}>
            {options.blockedReason ?? 'Your account cannot book trips right now. Please contact VMG.'}
          </AppText>
        </View>
      ) : null}

      {/* Schedule */}
      <View style={styles.section}>
        <SectionHeader title="SCHEDULE" />
        <Pressable
          onPress={() => setScheduleOpen(true)}
          accessibilityRole="button"
          accessibilityLabel={`Loading date & time, ${scheduleLabel}`}
          style={({ pressed }) => [styles.scheduleRow, pressed && styles.pressed]}
        >
          <IconCircle
            Icon={BookingCalendarIcon}
            size={AVATAR_SIZES.iconSm}
            backgroundColor={COLORS.white}
          />
          <View style={styles.scheduleTexts}>
            <AppText variant="caption1" color={COLORS.textSecondary}>
              Loading date & time
            </AppText>
            <AppText variant="body">{scheduleLabel}</AppText>
          </View>
          <IconBox Icon={ChevronIcon} size={ICON_SIZES.lg} />
        </Pressable>
      </View>

      {/* Routes */}
      <View style={styles.section}>
        <SectionHeader
          title="ROUTES"
          right={
            <AppText variant="footnoteSemiBold" color={COLORS.primary}>
              {`${plural(draft.routes.length, 'route')} · ${plural(stopCount, 'stop')}`}
            </AppText>
          }
        />
        <View style={styles.routes}>
          {draft.routes.map((route, index) => (
            <RouteCard
              key={route.id}
              index={index}
              route={route}
              editable
              reordering={reorderRouteId === route.id}
              onMore={() => setMenuRouteId(route.id)}
              onStopPress={({ kind, stopId }) => chooseLocation({ routeId: route.id, kind, stopId })}
              onAddStop={kind => chooseLocation({ routeId: route.id, kind })}
              onRemoveStop={stop => update(d => removeStop(d, { routeId: route.id, ...stop }))}
              onReorderStop={stop => update(d => moveStopUp(d, { routeId: route.id, ...stop }))}
              maxStops={limits.maxStopsPerRoute}
            />
          ))}

          {canAddRoute ? (
            <Pressable
              onPress={() => update(d => addRoute(d))}
              accessibilityRole="button"
              style={({ pressed }) => [styles.addRoute, pressed && styles.pressed]}
            >
              <IconBox Icon={PlusIcon} size={ICON_SIZES.lg} />
              <AppText variant="subheadlineSemiBold" color={COLORS.primary}>
                Add another route
              </AppText>
            </Pressable>
          ) : null}

          <AppText variant="footnote" color={COLORS.textTertiary}>
            Tap any stop to change its address. Each route needs at least one pickup and one
            drop-off, so the last one of each can't be removed.
            {` Up to ${plural(limits.maxRoutes, 'route')}, with up to ${limits.maxStopsPerRoute} pickups and ${limits.maxStopsPerRoute} drop-offs each.`}
          </AppText>
        </View>
      </View>

      {/* Load */}
      <View style={styles.section}>
        <SectionHeader title="LOAD" />
        <View style={styles.loadCard}>
          <LoadStepperRow
            label="Estimated tonnage"
            value={draft.tonnage}
            unit="tonnes"
            min={1}
            max={limits.maxTonnage}
            onChange={set('tonnage')}
          />
          <View style={styles.goodsType}>
            <AppText variant="caption1" color={COLORS.textSecondary}>
              Goods type
            </AppText>
            <SegmentedControl
              options={goodsTypes.map(type => type.label)}
              value={goodsTypeLabel}
              onChange={label => set('goodsType')(goodsTypes.find(type => type.label === label).value)}
            />
          </View>
          <LoadStepperRow
            label="Manpower"
            value={draft.manpower}
            unit={draft.manpower === 1 ? 'worker' : 'workers'}
            min={0}
            max={limits.maxManpower}
            onChange={set('manpower')}
          />
        </View>
      </View>

      <SelectSheet
        visible={scheduleOpen}
        title="Loading date & time"
        options={scheduleOptions.map(option => option.label)}
        value={scheduleLabel}
        onSelect={label =>
          set('loadingAt')(scheduleOptions.find(option => option.label === label).loadingAt)
        }
        onClose={() => setScheduleOpen(false)}
      />

      <ActionSheet
        visible={!!menuRoute}
        title={menuRoute ? `Route ${menuIndex + 1}` : ''}
        subtitle={menuRoute ? routeTitle(menuRoute) : ''}
        actions={routeActions}
        onClose={() => setMenuRouteId(null)}
      />
    </ScreenLayout>
  );
};

const styles = StyleSheet.create({
  content: {
    gap: SPACING.s20,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.s16,
  },
  section: {
    gap: SPACING.md,
  },
  blockedNote: {
    padding: SPACING.xxl,
    borderRadius: RADIUS.xl,
    backgroundColor: COLORS.primaryTint,
  },
  pressed: {
    opacity: OPACITY.pressed,
  },
  scheduleRow: {
    minHeight: SIZES.formRowHeight,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xl,
    paddingHorizontal: SPACING.s16,
    borderRadius: RADIUS.xl,
    backgroundColor: COLORS.fieldBackground,
  },
  scheduleTexts: {
    flex: 1,
    gap: SPACING.xxs,
    paddingVertical: SPACING.lg,
  },
  routes: {
    gap: SPACING.xl,
  },
  addRoute: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.md,
    paddingVertical: SPACING.xxl,
    borderWidth: BORDER_WIDTH.dashed,
    borderStyle: 'dashed',
    borderColor: COLORS.primary,
    borderRadius: RADIUS.xxl,
  },
  loadCard: {
    gap: SPACING.xxl,
    padding: SPACING.s16,
    borderRadius: RADIUS.xl,
    backgroundColor: COLORS.fieldBackground,
  },
  loadRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  loadTexts: {
    gap: SPACING.xxs,
  },
  goodsType: {
    gap: SPACING.md,
  },
});

export default NewBookingScreen;

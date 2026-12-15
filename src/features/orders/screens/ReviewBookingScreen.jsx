import React, { useCallback, useRef, useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import { CommonActions } from '@react-navigation/native';
import ScreenLayout from '../../../components/layout/ScreenLayout';
import AppText from '../../../components/ui/AppText';
import Button from '../../../components/ui/Button';
import GroupedList from '../../../components/ui/GroupedList';
import IconBox from '../../../components/ui/IconBox';
import InfoRow from '../../../components/ui/InfoRow';
import RouteCard from '../components/RouteCard';
import { useBookingDraft, useBookingOptions } from '../hooks';
import { formatLoadingAt } from '../mockData';
import {
  bookingStore,
  getBookingErrorMessage,
  toBookingPayload,
  validateDraft,
} from '../bookingStore';
import { orderService } from '../../../services';
import { useCustomerProfile } from '../../auth/hooks';
import { toOptionLabel } from '../../auth/registrationOptions';
import { orEmpty } from '../../../utils/format';
import { COLORS, ICON_SIZES, RADIUS, SPACING } from '../../../constants/theme';
import { BookingClockIcon } from '../../../assets/icons';

// Removed from the stack after submitting, so Back can't return to a sent booking.
const BOOKING_SCREENS = ['NewBooking', 'ChooseLocation', 'ReviewBooking'];

/** ISO date-time → "8 Dec 2026, 9:00 AM" */
const formatSchedule = loadingAt =>
  formatLoadingAt(loadingAt).replace(/^\w+, /, '').replace(' · ', ', ');

/** Booking – Review before submitting. */
const ReviewBookingScreen = ({ navigation }) => {
  const draft = useBookingDraft();
  const { profile } = useCustomerProfile();
  const { options } = useBookingOptions(false); // already loaded by New booking

  // The signed-in customer's own billing terms, e.g. "Monthly, 30 days credit".
  // From /me/options; the profile is only a fallback when that call failed.
  const billing = profile?.billing;
  const creditDays = Number(billing?.creditTermsDays) || 0;
  const profileBillingTerms = billing?.billingCycle
    ? `${toOptionLabel('billingCycles', billing.billingCycle)}, ${creditDays ? `${creditDays} days credit` : 'no credit'}`
    : orEmpty(null);
  const billingTerms = options.billing?.label ?? profileBillingTerms;
  const goodsType =
    options.goodsTypes.find(type => type.value === draft.goodsType)?.label ?? draft.goodsType;

  const isEditing = !!draft.editingId; // editing an existing booking → PUT
  const [submitting, setSubmitting] = useState(false);
  const submittingRef = useRef(false); // blocks a double tap before the re-render

  /** POST /bookings/me, then Request submitted (booking screens removed from the stack). */
  const submit = useCallback(async () => {
    if (submittingRef.current) {
      return;
    }
    // Checked again here: the loading time may have become too soon while on this screen.
    const errors = validateDraft(draft, options);
    if (errors.length) {
      Alert.alert('Check your booking', errors.join('\n'));
      return;
    }

    submittingRef.current = true;
    setSubmitting(true);
    try {
      if (isEditing) {
        // PUT, then back to the trip details (it reloads on focus) without the booking screens.
        await orderService.update(draft.editingId, toBookingPayload(draft));
        navigation.dispatch(state => {
          const routes = state.routes.filter(item => !BOOKING_SCREENS.includes(item.name));
          return CommonActions.reset({ ...state, routes, index: routes.length - 1 });
        });
        bookingStore.reset();
        Alert.alert('Booking updated', `Your changes to ${draft.editingCode} have been sent to our planner.`);
        return;
      }
      const response = await orderService.create(toBookingPayload(draft));
      const booking = response.data?.data;
      navigation.dispatch(state => {
        const routes = state.routes.filter(item => !BOOKING_SCREENS.includes(item.name));
        return CommonActions.reset({
          ...state,
          routes: [
            ...routes,
            { name: 'RequestSubmitted', params: { bookingId: booking?.id, bookingCode: booking?.bookingCode } },
          ],
          index: routes.length,
        });
      });
    } catch (error) {
      submittingRef.current = false;
      setSubmitting(false);
      Alert.alert(
        isEditing ? "Couldn't save changes" : "Couldn't submit booking",
        getBookingErrorMessage(error),
      );
    }
  }, [draft, isEditing, navigation, options]);

  const details = [
    { label: 'Loading date & time', value: formatSchedule(draft.loadingAt) },
    { label: 'Estimated tonnage', value: `${draft.tonnage} tonnes` },
    { label: 'Goods type', value: goodsType },
    { label: 'Manpower', value: `${draft.manpower} ${draft.manpower === 1 ? 'worker' : 'workers'}` },
    { label: 'Billing', value: billingTerms },
  ];

  return (
    <ScreenLayout
      navBar={{ title: 'Review', backLabel: 'Edit', onBack: navigation.goBack }}
      contentStyle={styles.content}
      footer={
        <Button
          title={
            isEditing
              ? submitting ? 'Saving…' : 'Save changes'
              : submitting ? 'Submitting…' : 'Submit request'
          }
          onPress={submit}
          disabled={submitting}
        />
      }
    >
      <AppText variant="title1" accessibilityRole="header">
        {isEditing ? 'Check your changes' : 'Check your booking'}
      </AppText>

      <View style={styles.routes}>
        {draft.routes.map((route, index) => (
          <RouteCard key={route.id} index={index} route={route} onEdit={navigation.goBack} />
        ))}
      </View>

      <GroupedList style={styles.details}>
        {details.map(row => (
          <InfoRow key={row.label} label={row.label} value={row.value} />
        ))}
      </GroupedList>

      <View style={styles.note}>
        <IconBox Icon={BookingClockIcon} size={ICON_SIZES.xl} />
        <AppText variant="footnote" color={COLORS.primary} style={styles.noteText}>
          Our planner will call you to confirm the details and price, and will set the trip type
          (one way, two way or console) before assigning a driver.
        </AppText>
      </View>
    </ScreenLayout>
  );
};

const styles = StyleSheet.create({
  content: {
    gap: SPACING.s20,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.xl,
  },
  routes: {
    gap: SPACING.lg,
  },
  details: {
    borderRadius: RADIUS.xxl,
  },
  note: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: SPACING.xl,
    padding: SPACING.xxl,
    borderRadius: RADIUS.xl,
    backgroundColor: COLORS.primaryTint,
  },
  noteText: {
    flex: 1,
  },
});

export default ReviewBookingScreen;

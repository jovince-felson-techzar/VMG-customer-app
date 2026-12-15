import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import ScreenLayout from '../../../components/layout/ScreenLayout';
import AppText from '../../../components/ui/AppText';
import Button from '../../../components/ui/Button';
import FormRow from '../../../components/ui/FormRow';
import FormSection from '../../../components/ui/FormSection';
import GroupedList from '../../../components/ui/GroupedList';
import IconCircle from '../../../components/ui/IconCircle';
import SearchField from '../../../components/ui/SearchField';
import SelectSheet from '../../../components/ui/SelectSheet';
import { bookingStore, getCustomerPlace, setStopPlace } from '../bookingStore';
import {
  ALL_CITIES,
  CITIES_BY_STATE,
  getOptionLabels,
} from '../../auth/registrationOptions';
import { orderService } from '../../../services';
import {
  AVATAR_SIZES,
  BORDER_WIDTH,
  COLORS,
  CONTROL_SIZES,
  OPACITY,
  RADIUS,
  SHADOWS,
  SIZES,
  SPACING,
} from '../../../constants/theme';
import {
  LocationBuildingIcon,
  LocationRecentIcon,
  LocationSavedIcon,
} from '../../../assets/icons';
import MapImage from '../../../assets/images/map.svg';

const SEARCH_DELAY_MS = 300;
const SAVED_PLACES_LIMIT = 20;

const EMPTY_FORM = { locationName: '', address: '', state: '', city: '', postalCode: '' };

const sameAddress = (a, b) =>
  a.address.toLowerCase() === b.address.toLowerCase() &&
  a.city.toLowerCase() === b.city.toLowerCase();

/** Search result row. */
const LocationRow = ({ Icon, title, subtitle, highlighted, onPress }) => (
  <Pressable
    onPress={onPress}
    accessibilityRole="button"
    accessibilityLabel={`${title}, ${subtitle}`}
    style={({ pressed }) => [styles.row, pressed && styles.pressed]}
  >
    <IconCircle
      Icon={Icon}
      size={AVATAR_SIZES.iconLg}
      backgroundColor={highlighted ? COLORS.primary : COLORS.fieldBackground}
    />
    <View style={styles.rowTexts}>
      <AppText variant="body" color={highlighted ? COLORS.primary : COLORS.textPrimary}>
        {title}
      </AppText>
      <AppText variant="footnote" color={COLORS.textSecondary}>
        {subtitle}
      </AppText>
    </View>
  </Pressable>
);

/**
 * The customer's saved places (favourites first, then recently used),
 * searched on the backend as the user types.
 */
const useSavedPlaces = search => {
  const [places, setPlaces] = useState([]);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    const timer = setTimeout(async () => {
      try {
        const response = await orderService.getLocations({
          search: search || undefined,
          limit: SAVED_PLACES_LIMIT,
        });
        if (active) {
          setPlaces(response.data?.data ?? []);
          setFailed(false);
        }
      } catch {
        if (active) {
          setFailed(true);
        }
      }
    }, SEARCH_DELAY_MS);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [search]);

  return { places, failed };
};

/**
 * Booking – Choose location (map + search).
 * Params: { routeId, kind: 'pickups'|'dropoffs', stopId? } – without
 * `stopId` the chosen place is added as a new stop.
 *
 * The customer picks their registered address or a saved place, or
 * enters a new address (address + state + city are required by the API).
 */
const ChooseLocationScreen = ({ navigation, route }) => {
  const { routeId, kind, stopId } = route.params ?? {};
  const [query, setQuery] = useState('');
  const typed = query.trim();
  const { places, failed } = useSavedPlaces(typed);

  const [form, setForm] = useState(null); // null = search list, object = new-address form
  const [selectField, setSelectField] = useState(null); // 'state' | 'city'

  // The signed-in customer's registered address (hidden when the search doesn't match it).
  const registered = useMemo(() => {
    const place = getCustomerPlace();
    if (!place) {
      return null;
    }
    const text = `${place.address}, ${place.city}, ${place.state}`;
    return text.toLowerCase().includes(typed.toLowerCase()) ? place : null;
  }, [typed]);

  // The registered address is shown on its own row, so skip its saved-place copy.
  const savedPlaces = registered
    ? places.filter(place => !sameAddress(place, registered))
    : places;

  const choose = useCallback(
    place => {
      bookingStore.update(draft => setStopPlace(draft, { routeId, kind, stopId, place }));
      navigation.goBack();
    },
    [kind, navigation, routeId, stopId],
  );

  const chooseSaved = place =>
    choose({
      savedLocationId: place.id,
      locationName: place.locationName,
      address: place.address,
      city: place.city,
      state: place.state,
      postalCode: place.postalCode,
    });

  /* ── New-address form ── */
  const openForm = () => setForm({ ...EMPTY_FORM, address: typed });
  const setField = key => value =>
    setForm(current => ({
      ...current,
      [key]: value,
      ...(key === 'state' && value !== current.state ? { city: '' } : null), // city belongs to a state
    }));
  const formComplete = !!form && !!form.address.trim() && !!form.state && !!form.city;
  const useNewAddress = () =>
    choose({
      locationName: form.locationName.trim() || null,
      address: form.address.trim(),
      city: form.city,
      state: form.state,
      postalCode: form.postalCode.trim() || null,
    });

  const selectOptions =
    selectField === 'state'
      ? getOptionLabels('states')
      : CITIES_BY_STATE[form?.state] ?? ALL_CITIES;

  return (
    <ScreenLayout
      navBar={{
        title: kind === 'pickups' ? 'Pickup point' : 'Destination',
        onBack: form ? () => setForm(null) : navigation.goBack,
      }}
      contentStyle={styles.content}
      footer={
        form ? (
          <Button title="Use this address" onPress={useNewAddress} disabled={!formComplete} />
        ) : undefined
      }
    >
      <View style={styles.map}>
        <MapImage width="100%" height={SIZES.mapHeight} preserveAspectRatio="xMidYMid slice" />
        <View style={styles.pinLayer} pointerEvents="none">
          <View style={styles.pin}>
            <View style={styles.pinCentre} />
          </View>
        </View>
      </View>

      <View style={styles.sheet}>
        <View style={styles.grabber} />

        {form ? (
          <FormSection title="NEW ADDRESS">
            <FormRow
              label="Place name"
              placeholder="Enter place name (optional)"
              value={form.locationName}
              onChangeText={setField('locationName')}
              maxLength={191}
            />
            <FormRow
              label="Address"
              placeholder="Enter street address"
              value={form.address}
              onChangeText={setField('address')}
              maxLength={500}
              autoComplete="street-address"
            />
            <FormRow
              type="select"
              label="State"
              placeholder="Select state"
              value={form.state}
              onPress={() => setSelectField('state')}
            />
            <FormRow
              type="select"
              label="City"
              placeholder="Select city"
              value={form.city}
              onPress={() => setSelectField('city')}
            />
            <FormRow
              label="Postal code"
              placeholder="Enter postal code (optional)"
              value={form.postalCode}
              onChangeText={setField('postalCode')}
              maxLength={10}
              keyboardType="number-pad"
              autoComplete="postal-code"
            />
          </FormSection>
        ) : (
          <>
            <SearchField value={query} onChangeText={setQuery} placeholder="Enter address" />

            <GroupedList
              backgroundColor={COLORS.white}
              separatorInset={SIZES.locationSeparatorInset}
            >
              <LocationRow
                Icon={LocationBuildingIcon}
                title={typed || 'Enter a new address'}
                subtitle={typed ? 'Add city and state for this address' : 'Address, city and state'}
                highlighted
                onPress={openForm}
              />
              {registered ? (
                <LocationRow
                  Icon={LocationSavedIcon}
                  title="Registered address"
                  subtitle={`${registered.address}, ${registered.city}`}
                  onPress={() => choose(registered)}
                />
              ) : null}
              {savedPlaces.map(place => (
                <LocationRow
                  key={place.id}
                  Icon={place.isFavorite ? LocationSavedIcon : LocationRecentIcon}
                  title={place.title}
                  subtitle={place.subtitle}
                  onPress={() => chooseSaved(place)}
                />
              ))}
            </GroupedList>

            {failed ? (
              <AppText variant="footnote" color={COLORS.textTertiary}>
                Couldn't load your saved places. You can still enter a new address.
              </AppText>
            ) : null}
          </>
        )}
      </View>

      <SelectSheet
        visible={!!selectField}
        title={selectField === 'state' ? 'State' : 'City'}
        options={selectOptions}
        value={selectField ? form?.[selectField] : undefined}
        onSelect={value => setField(selectField)(value)}
        onClose={() => setSelectField(null)}
      />
    </ScreenLayout>
  );
};

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: SPACING.none,
  },
  map: {
    height: SIZES.mapHeight,
    overflow: 'hidden',
  },
  pinLayer: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: SPACING.s28, // pin sits above the map centre
  },
  pin: {
    width: AVATAR_SIZES.mapPin,
    height: AVATAR_SIZES.mapPin,
    borderRadius: RADIUS.full,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.primary,
  },
  pinCentre: {
    width: CONTROL_SIZES.mapPinCentre,
    height: CONTROL_SIZES.mapPinCentre,
    borderRadius: RADIUS.full,
    borderWidth: BORDER_WIDTH.pin,
    borderColor: COLORS.white,
    backgroundColor: COLORS.primary,
  },
  sheet: {
    flexGrow: 1,
    gap: SPACING.s16,
    paddingTop: SPACING.lg,
    paddingHorizontal: SPACING.screenX,
    borderTopLeftRadius: RADIUS.xxxxl,
    borderTopRightRadius: RADIUS.xxxxl,
    backgroundColor: COLORS.white,
    boxShadow: SHADOWS.sheet,
  },
  grabber: {
    alignSelf: 'center',
    width: CONTROL_SIZES.grabber.width,
    height: CONTROL_SIZES.grabber.height,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.radioBorder,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xl,
    paddingVertical: SPACING.xl,
  },
  pressed: {
    opacity: OPACITY.pressed,
  },
  rowTexts: {
    flex: 1,
    gap: SPACING.xxs,
  },
});

export default ChooseLocationScreen;

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Alert,
  BackHandler,
  PermissionsAndroid,
  Platform,
  Pressable,
  StyleSheet,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Geolocation from '@react-native-community/geolocation';
import NavBar from '../../../components/layout/NavBar';
import ScreenLayout from '../../../components/layout/ScreenLayout';
import AppText from '../../../components/ui/AppText';
import Button from '../../../components/ui/Button';
import FormRow from '../../../components/ui/FormRow';
import FormSection from '../../../components/ui/FormSection';
import GroupedList from '../../../components/ui/GroupedList';
import IconCircle from '../../../components/ui/IconCircle';
import SearchField from '../../../components/ui/SearchField';
import SelectSheet from '../../../components/ui/SelectSheet';
import MapPicker from '../components/MapPicker';
import {
  bookingStore,
  getBookingErrorMessage,
  getCustomerPlace,
  setStopPlace,
} from '../bookingStore';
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
  LocationCurrentIcon,
  LocationRecentIcon,
  LocationSavedIcon,
} from '../../../assets/icons';
import MapImage from '../../../assets/images/map.svg';

const SEARCH_DELAY_MS = 300;
const SAVED_PLACES_LIMIT = 20;
const ADDRESS_LOOKUP_DELAY_MS = 600; // after the map stops moving
// Map start when the stop has no pinned position yet: central Kuala Lumpur.
const DEFAULT_MAP_CENTER = { latitude: 3.139, longitude: 101.6869 };
const DEFAULT_MAP_ZOOM = 12;

const EMPTY_FORM = {
  locationName: '',
  address: '',
  state: '',
  city: '',
  postalCode: '',
  latitude: null, // set when the address came from "Choose on map"
  longitude: null,
};

Geolocation.setRNConfiguration({ skipPermissionRequests: false, authorizationLevel: 'whenInUse' });

/** The phone's position ({ latitude, longitude }); asks for permission first on Android. */
const getCurrentPosition = async () => {
  if (Platform.OS === 'android') {
    const result = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
    );
    if (result !== PermissionsAndroid.RESULTS.GRANTED) {
      throw new Error('permission');
    }
  }
  return new Promise((resolve, reject) =>
    Geolocation.getCurrentPosition(
      position => resolve(position.coords),
      reject,
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 60000 },
    ),
  );
};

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
 * The customer picks their registered address or a saved place, enters a
 * new address by hand, or pins it on the map ("Choose on map" – the pin's
 * address is looked up by the backend and opened in the same form to check).
 * Address + state + city are required by the API.
 */
const ChooseLocationScreen = ({ navigation, route }) => {
  const { routeId, kind, stopId } = route.params ?? {};
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState('');
  const typed = query.trim();
  const { places, failed } = useSavedPlaces(typed);

  const [form, setForm] = useState(null); // null = search list, object = new-address form
  const [selectField, setSelectField] = useState(null); // 'state' | 'city'

  /* ── Choose on map ── */
  const [mapOpen, setMapOpen] = useState(false);
  const [mapFailed, setMapFailed] = useState(false);
  const [locating, setLocating] = useState(false);
  // Address under the pin: { status: 'moving'|'loading'|'found'|'error', place?, message? }
  const [pin, setPin] = useState({ status: 'loading' });
  const mapRef = useRef(null);
  const lookupTimer = useRef(null);
  const latestLookup = useRef(0); // a slow answer for an old pin position is ignored

  // Start the map at the stop's pinned position when it has one.
  const mapStart = useMemo(() => {
    const stop = bookingStore
      .get()
      .routes.find(item => item.id === routeId)
      ?.[kind]?.find(item => item.id === stopId);
    return stop?.latitude != null && stop?.longitude != null
      ? { center: { latitude: stop.latitude, longitude: stop.longitude }, zoom: undefined }
      : { center: DEFAULT_MAP_CENTER, zoom: DEFAULT_MAP_ZOOM };
  }, [kind, routeId, stopId]);

  const onMapMoveStart = useCallback(() => {
    clearTimeout(lookupTimer.current);
    latestLookup.current += 1;
    setPin({ status: 'moving' });
  }, []);

  const onMapCenterChange = useCallback(({ latitude, longitude }) => {
    clearTimeout(lookupTimer.current);
    const lookup = (latestLookup.current += 1);
    setPin({ status: 'loading' });
    lookupTimer.current = setTimeout(async () => {
      try {
        const response = await orderService.reverseGeocode(latitude, longitude);
        if (lookup === latestLookup.current) {
          setPin({ status: 'found', place: response.data?.data });
        }
      } catch (error) {
        if (lookup === latestLookup.current) {
          setPin({ status: 'error', message: getBookingErrorMessage(error) });
        }
      }
    }, ADDRESS_LOOKUP_DELAY_MS);
  }, []);

  useEffect(() => () => clearTimeout(lookupTimer.current), []);

  const locate = useCallback(async () => {
    setLocating(true);
    try {
      const { latitude, longitude } = await getCurrentPosition();
      mapRef.current?.moveTo(latitude, longitude);
    } catch (error) {
      Alert.alert(
        "Couldn't get your location",
        error.message === 'permission'
          ? 'Allow location access for VMG in your phone settings, or move the map to your location.'
          : 'Turn on location (GPS) and try again, or move the map to your location.',
      );
    } finally {
      setLocating(false);
    }
  }, []);

  const openMap = useCallback(() => {
    setPin({ status: 'loading' });
    setMapFailed(false);
    setMapOpen(true);
  }, []);

  /** Pin confirmed: open the address form filled from the map, to check before using it. */
  const useMapPlace = () => {
    const place = pin.place;
    setForm({
      locationName: place.locationName ?? '',
      address: place.address ?? '',
      state: place.state ?? '',
      city: place.city ?? '',
      postalCode: place.postalCode ?? '',
      latitude: place.latitude,
      longitude: place.longitude,
    });
    setMapOpen(false);
  };

  // Android back closes the map / form first instead of leaving the screen.
  useEffect(() => {
    if (!mapOpen && !form) {
      return undefined;
    }
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      if (mapOpen) {
        setMapOpen(false);
      } else {
        setForm(null);
      }
      return true;
    });
    return () => subscription.remove();
  }, [form, mapOpen]);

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
      latitude: place.latitude ?? null,
      longitude: place.longitude ?? null,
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
      latitude: form.latitude,
      longitude: form.longitude,
    });

  const selectOptions =
    selectField === 'state'
      ? getOptionLabels('states')
      : CITIES_BY_STATE[form?.state] ?? ALL_CITIES;

  /* ── Map view (full screen, no scroll view: the map needs all pan gestures) ── */
  if (mapOpen) {
    const pinText = {
      moving: { title: 'Move the map to place the pin', subtitle: ' ' },
      loading: { title: 'Finding address…', subtitle: ' ' },
      found: {
        title: pin.place?.locationName || pin.place?.address || 'Pinned location',
        subtitle: [pin.place?.locationName ? pin.place?.address : null, pin.place?.city, pin.place?.state]
          .filter(Boolean)
          .join(', '),
      },
      error: { title: 'No address here', subtitle: pin.message },
    }[pin.status];

    return (
      <View style={[styles.mapScreen, { paddingTop: insets.top }]}>
        <NavBar
          title={kind === 'pickups' ? 'Pickup point' : 'Destination'}
          backLabel="Back"
          onBack={() => setMapOpen(false)}
        />

        <View style={styles.mapArea}>
          {mapFailed ? (
            <View style={styles.mapFallback}>
              <AppText variant="subheadline" color={COLORS.textSecondary} style={styles.center}>
                The map could not load. Check your internet connection, or go back and enter the
                address.
              </AppText>
            </View>
          ) : (
            <MapPicker
              ref={mapRef}
              initialCenter={mapStart.center}
              initialZoom={mapStart.zoom}
              onMoveStart={onMapMoveStart}
              onCenterChange={onMapCenterChange}
              onLoadError={() => setMapFailed(true)}
            />
          )}

          {/* Pin fixed in the middle: the map moves under it. */}
          <View style={styles.mapPinLayer} pointerEvents="none">
            <View style={styles.pin}>
              <View style={styles.pinCentre} />
            </View>
          </View>

          <Pressable
            onPress={locate}
            disabled={locating || mapFailed}
            accessibilityRole="button"
            accessibilityLabel="Use my current location"
            style={({ pressed }) => [styles.gpsButton, (pressed || locating) && styles.pressed]}
          >
            <IconCircle
              Icon={LocationCurrentIcon}
              size={AVATAR_SIZES.iconLg}
              backgroundColor={COLORS.white}
            />
          </Pressable>
        </View>

        <View
          style={[styles.mapCard, { paddingBottom: Math.max(insets.bottom, SIZES.minBottomInset) }]}
        >
          <View style={styles.mapCardTexts}>
            <AppText variant="headline" numberOfLines={2}>
              {pinText.title}
            </AppText>
            <AppText variant="footnote" color={COLORS.textSecondary} numberOfLines={2}>
              {pinText.subtitle}
            </AppText>
          </View>
          <Button
            title="Use this location"
            onPress={useMapPlace}
            disabled={pin.status !== 'found'}
          />
        </View>
      </View>
    );
  }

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
      {/* Map preview: tapping it opens "Choose on map". */}
      <Pressable
        onPress={openMap}
        accessibilityRole="button"
        accessibilityLabel="Choose on map"
        style={styles.map}
      >
        <MapImage width="100%" height={SIZES.mapHeight} preserveAspectRatio="xMidYMid slice" />
        <View style={styles.pinLayer} pointerEvents="none">
          <View style={styles.pin}>
            <View style={styles.pinCentre} />
          </View>
        </View>
      </Pressable>

      <View style={styles.sheet}>
        <View style={styles.grabber} />

        {form ? (
          <FormSection
            title="NEW ADDRESS"
            note={
              form.latitude != null
                ? 'Pinned on the map. Check the address and add a place name if you like.'
                : undefined
            }
          >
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
              <LocationRow
                Icon={LocationCurrentIcon}
                title="Choose on map"
                subtitle="Drop a pin or use your current location"
                onPress={openMap}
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
  mapScreen: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  mapArea: {
    flex: 1,
  },
  mapFallback: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: SPACING.screenX,
    backgroundColor: COLORS.fieldBackground,
  },
  center: {
    textAlign: 'center',
  },
  mapPinLayer: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center', // pin centre = map centre = the chosen point
  },
  gpsButton: {
    position: 'absolute',
    right: SPACING.screenX,
    bottom: SPACING.s16,
    borderRadius: RADIUS.full,
    boxShadow: SHADOWS.sheet,
  },
  mapCard: {
    gap: SPACING.s16,
    paddingTop: SPACING.s16,
    paddingHorizontal: SPACING.screenX,
    borderTopLeftRadius: RADIUS.xxxxl,
    borderTopRightRadius: RADIUS.xxxxl,
    backgroundColor: COLORS.white,
    boxShadow: SHADOWS.sheet,
  },
  mapCardTexts: {
    gap: SPACING.xxs,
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

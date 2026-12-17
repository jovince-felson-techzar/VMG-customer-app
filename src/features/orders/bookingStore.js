import { getScheduleOptions } from './mockData';
import { sessionStore } from '../auth/sessionStore';

/**
 * New-booking draft store.
 *
 * The draft is shared by New booking, Choose location and Review, so a
 * location picked on another screen lands straight in the draft.
 * Plain JS store + useSyncExternalStore (see hooks.js) – no extra dependency.
 */
let nextId = 100;
export const createId = prefix => `${prefix}-${(nextId += 1)}`;

/*
 * A stop ("place") in the draft:
 *   { id, savedLocationId?, locationName, address, city, state, postalCode, latitude?, longitude? }
 * savedLocationId is set when the place was picked from the customer's
 * saved places (GET /bookings/me/locations); latitude / longitude when it
 * was pinned on the map (or the saved place has them).
 */

/** One line shown on a stop row, e.g. "Hicom Glenmarie, Jalan U1/46, SHAH ALAM". */
export const stopText = stop =>
  [stop.locationName, stop.address, stop.city].filter(Boolean).join(', ');

/** The signed-in customer's registered address as a place (or null). */
export const getCustomerPlace = () => {
  const address = sessionStore.get().profile?.address;
  if (!address?.addressLine1 || !address.city || !address.state) {
    return null;
  }
  return {
    locationName: null,
    address: [address.addressLine1, address.addressLine2].filter(Boolean).join(', '),
    city: address.city,
    state: address.state,
    postalCode: address.postalCode || null,
  };
};

/* ── Booking options (GET /bookings/me/options) ─────────────── */

/**
 * Used until the options call finishes, or if it fails. Same values as
 * the backend seed. `canBook: null` = not known yet (the backend still
 * checks it on submit).
 */
const DEFAULT_OPTIONS = {
  canBook: null,
  blockedReason: null,
  goodsTypes: [
    { value: 'LOOSE', label: 'Loose' },
    { value: 'PALLET', label: 'Pallet' },
    { value: 'BAG', label: 'Bag' },
  ],
  limits: { maxRoutes: 10, maxStopsPerRoute: 10, maxTonnage: 100, maxManpower: 20, minLeadMinutes: 60 },
  billing: null, // { label: "Monthly, 30 days credit", … }
  defaults: { tonnage: 1, goodsType: 'LOOSE', manpower: 0 },
};

const createOptionsStore = () => {
  let options = DEFAULT_OPTIONS;
  const listeners = new Set();
  return {
    get: () => options,
    /** Merge the API response over the defaults (keeps a default for anything missing). */
    set: loaded => {
      options = {
        ...DEFAULT_OPTIONS,
        ...loaded,
        goodsTypes: loaded?.goodsTypes?.length ? loaded.goodsTypes : DEFAULT_OPTIONS.goodsTypes,
        limits: { ...DEFAULT_OPTIONS.limits, ...loaded?.limits },
        defaults: { ...DEFAULT_OPTIONS.defaults, ...loaded?.defaults },
      };
      listeners.forEach(listener => listener());
    },
    reset: () => {
      options = DEFAULT_OPTIONS;
      listeners.forEach(listener => listener());
    },
    subscribe: listener => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };
};

export const bookingOptionsStore = createOptionsStore();

/** Earliest loading time the backend accepts (now + lead time). */
const earliestLoadingAt = limits => Date.now() + limits.minLeadMinutes * 60000;

/** Schedule slots the customer can still pick (not too soon for the lead time). */
export const getBookableSchedule = (limits = bookingOptionsStore.get().limits) => {
  const earliest = earliestLoadingAt(limits);
  return getScheduleOptions().filter(slot => new Date(slot.loadingAt).getTime() >= earliest);
};

/** Fresh draft: first pickup = the customer's own registered address. */
const createDraft = () => {
  const place = getCustomerPlace();
  const { defaults } = bookingOptionsStore.get();
  return {
    loadingAt: (getBookableSchedule()[0] ?? getScheduleOptions()[0]).loadingAt, // ISO date-time
    routes: [
      {
        id: createId('route'),
        pickups: place ? [{ id: createId('stop'), ...place }] : [],
        dropoffs: [],
      },
    ],
    tonnage: defaults.tonnage,
    goodsType: defaults.goodsType, // option value, e.g. "PALLET"
    manpower: defaults.manpower,
  };
};

const createBookingStore = () => {
  let draft = null; // created on first use, when the customer's profile is known
  const listeners = new Set();

  return {
    get: () => {
      if (!draft) {
        draft = createDraft();
      }
      return draft;
    },
    /** `update(draft => nextDraft)` */
    update: updater => {
      const current = draft ?? createDraft();
      const next = updater(current);
      if (next !== draft) {
        draft = next;
        listeners.forEach(listener => listener());
      }
    },
    /** Replace the whole draft (used to edit an existing booking – see bookingToDraft). */
    set: next => {
      draft = next;
      listeners.forEach(listener => listener());
    },
    /** Start over (after a booking, on sign-in / sign-out). */
    reset: () => {
      draft = null;
      listeners.forEach(listener => listener());
    },
    subscribe: listener => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };
};

export const bookingStore = createBookingStore();

/* ── Edit an existing booking ───────────────────────────────── */

const toPlace = stop => ({
  id: `edit-stop-${stop.id}`, // own prefix: never clashes with createId('stop')
  locationName: stop.locationName ?? null,
  address: stop.address,
  city: stop.city,
  state: stop.state,
  postalCode: stop.postalCode ?? null,
  latitude: stop.latitude ?? null,
  longitude: stop.longitude ?? null,
});

/**
 * Booking from GET /bookings/me/:id → draft for the booking screens.
 * `editingId` / `editingCode` switch them to edit mode (PUT instead of POST).
 * `notes` is kept so saving does not erase it (the app has no notes field,
 * and PUT replaces the whole booking).
 */
export const bookingToDraft = booking => ({
  editingId: booking.id,
  editingCode: booking.bookingCode,
  loadingAt: booking.loadingAt,
  routes: booking.routes.map(route => ({
    id: `edit-route-${route.id}`,
    pickups: route.pickups.map(toPlace),
    dropoffs: route.dropoffs.map(toPlace),
  })),
  tonnage: booking.load.tonnage,
  goodsType: booking.load.goodsType,
  manpower: booking.load.manpower,
  notes: booking.notes ?? null,
});

/* ── Draft helpers (pure functions) ─────────────────────────── */

const mapRoute = (draft, routeId, fn) => ({
  ...draft,
  routes: draft.routes.map(route => (route.id === routeId ? fn(route) : route)),
});

/**
 * Puts `place` on an existing stop, or adds a new stop when `stopId` is empty.
 * The place replaces the old one completely (also clears an old savedLocationId).
 */
export const setStopPlace = (draft, { routeId, kind, stopId, place }) =>
  mapRoute(draft, routeId, route => ({
    ...route,
    [kind]: stopId
      ? route[kind].map(stop => (stop.id === stopId ? { id: stop.id, ...place } : stop))
      : [...route[kind], { id: createId('stop'), ...place }],
  }));

export const removeStop = (draft, { routeId, kind, stopId }) =>
  mapRoute(draft, routeId, route => ({
    ...route,
    [kind]: route[kind].filter(stop => stop.id !== stopId),
  }));

/** Moves a stop one place up (the first stop moves to the end). */
export const moveStopUp = (draft, { routeId, kind, stopId }) =>
  mapRoute(draft, routeId, route => {
    const stops = [...route[kind]];
    const index = stops.findIndex(stop => stop.id === stopId);
    const [stop] = stops.splice(index, 1);
    stops.splice(index === 0 ? stops.length : index - 1, 0, stop);
    return { ...route, [kind]: stops };
  });

export const addRoute = (draft, route) => ({
  ...draft,
  routes: [...draft.routes, { id: createId('route'), pickups: [], dropoffs: [], ...route }],
});

export const duplicateRoute = (draft, routeId) => {
  const source = draft.routes.find(route => route.id === routeId);
  const copyStops = stops => stops.map(stop => ({ ...stop, id: createId('stop') }));
  return addRoute(draft, {
    pickups: copyStops(source.pickups),
    dropoffs: copyStops(source.dropoffs),
  });
};

/** Drop-offs become pickups and the other way round. */
export const reverseRoute = (draft, routeId) =>
  mapRoute(draft, routeId, route => ({
    ...route,
    pickups: [...route.dropoffs].reverse(),
    dropoffs: [...route.pickups].reverse(),
  }));

export const removeRoute = (draft, routeId) => ({
  ...draft,
  routes: draft.routes.filter(route => route.id !== routeId),
});

/* ── Options & checks ───────────────────────────────────────── */

/**
 * Brings the draft inside the loaded options: a goods type the backend
 * knows, tonnage / manpower within the limits, a loading time that is
 * not too soon. Returns the same draft when nothing changes.
 */
export const fitDraftToOptions = (draft, options) => {
  const { goodsTypes, limits, defaults } = options;
  const changes = {};
  if (!goodsTypes.some(type => type.value === draft.goodsType)) {
    changes.goodsType = defaults.goodsType ?? goodsTypes[0].value;
  }
  if (draft.tonnage > limits.maxTonnage) {
    changes.tonnage = limits.maxTonnage;
  }
  if (draft.manpower > limits.maxManpower) {
    changes.manpower = limits.maxManpower;
  }
  // A booking being edited keeps its own time; the check before Review
  // asks the customer to pick a later one if it has become too soon.
  const firstSlot = getBookableSchedule(limits)[0];
  if (!draft.editingId && firstSlot && new Date(draft.loadingAt).getTime() < earliestLoadingAt(limits)) {
    changes.loadingAt = firstSlot.loadingAt;
  }
  return Object.keys(changes).length ? { ...draft, ...changes } : draft;
};

/** Problems that would make the backend refuse the booking (empty list = OK). */
export const validateDraft = (draft, { limits }) => {
  const errors = [];
  if (draft.routes.length > limits.maxRoutes) {
    errors.push(`A booking can have at most ${limits.maxRoutes} routes.`);
  }
  draft.routes.forEach((route, index) => {
    const name = `Route ${index + 1}`;
    if (!route.pickups.length) {
      errors.push(`${name} needs a pickup point.`);
    }
    if (!route.dropoffs.length) {
      errors.push(`${name} needs a drop-off point.`);
    }
    if (route.pickups.length > limits.maxStopsPerRoute || route.dropoffs.length > limits.maxStopsPerRoute) {
      errors.push(`${name} can have at most ${limits.maxStopsPerRoute} pickups and ${limits.maxStopsPerRoute} drop-offs.`);
    }
  });
  if (!(draft.tonnage > 0) || draft.tonnage > limits.maxTonnage) {
    errors.push(`Estimated tonnage must be more than 0 and at most ${limits.maxTonnage} tonnes.`);
  }
  if (draft.manpower < 0 || draft.manpower > limits.maxManpower) {
    errors.push(`Manpower can be at most ${limits.maxManpower} workers.`);
  }
  if (new Date(draft.loadingAt).getTime() < earliestLoadingAt(limits)) {
    errors.push(`Loading time must be at least ${limits.minLeadMinutes} minutes from now. Choose a later time.`);
  }
  return errors;
};

/* ── API payload ────────────────────────────────────────────── */

/** A saved place is sent by id (the backend fills in its address); a typed one with its fields. */
const toStopPayload = stop =>
  stop.savedLocationId
    ? { savedLocationId: stop.savedLocationId }
    : {
        locationName: stop.locationName || null,
        address: stop.address,
        city: stop.city,
        state: stop.state,
        postalCode: stop.postalCode || null,
        // Pinned on the map: the driver gets the exact point.
        ...(stop.latitude != null && stop.longitude != null
          ? { latitude: stop.latitude, longitude: stop.longitude }
          : null),
      };

/** Backend field path → words the customer knows, e.g. "body.routes.1.dropoffs.0.city" → "Route 2, drop-off 1". */
const fieldName = field => {
  const path = field.replace(/^body\./, '');
  const stop = path.match(/^routes\.(\d+)\.(pickups|dropoffs)\.(\d+)/);
  if (stop) {
    const kind = stop[2] === 'pickups' ? 'pickup' : 'drop-off';
    return `Route ${Number(stop[1]) + 1}, ${kind} ${Number(stop[3]) + 1}`;
  }
  const routeMatch = path.match(/^routes\.(\d+)/);
  if (routeMatch) {
    return `Route ${Number(routeMatch[1]) + 1}`;
  }
  return {
    loadingAt: 'Loading date & time',
    'load.tonnage': 'Estimated tonnage',
    'load.goodsType': 'Goods type',
    'load.manpower': 'Manpower',
  }[path];
};

/** Booking API error → text for an alert. */
export const getBookingErrorMessage = error => {
  if (!error.response) {
    return "Can't reach the server. Check your internet connection and try again.";
  }
  const { message, errors } = error.response.data ?? {};
  if (!errors?.length) {
    return message ?? 'Something went wrong. Please try again.';
  }
  const lines = errors.map(({ field = '', message: fieldMessage }) => {
    const name = fieldName(field);
    const alreadyNamed = name && fieldMessage.toLowerCase().startsWith(name.toLowerCase());
    return name && !alreadyNamed ? `${name}: ${fieldMessage}` : fieldMessage;
  });
  return [...new Set(lines)].join('\n');
};

/** Draft → body for POST / PUT /bookings/me. */
export const toBookingPayload = draft => ({
  loadingAt: draft.loadingAt,
  routes: draft.routes.map(route => ({
    pickups: route.pickups.map(toStopPayload),
    dropoffs: route.dropoffs.map(toStopPayload),
  })),
  load: {
    tonnage: draft.tonnage,
    goodsType: draft.goodsType, // option value from /me/options, e.g. "PALLET"
    manpower: draft.manpower,
  },
  // Only edits carry notes (kept from the booking); a new booking sends none.
  ...(draft.notes ? { notes: draft.notes } : null),
});

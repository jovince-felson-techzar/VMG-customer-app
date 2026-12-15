/**
 * Trip statuses and booking → screen helpers.
 *
 * Keys are the backend booking statuses (GET /bookings/me). Each status
 * has its chip label / tone, the Trips tab it belongs to and the trip
 * detail screen that shows it.
 */
export const TRIP_STATUS = {
  PENDING_REVIEW: { label: 'Under review', tone: 'orange', filter: 'active', screen: 'TripReview' },
  CONFIRMED: { label: 'Price confirmed', tone: 'green', filter: 'active', screen: 'TripDriverAssigned' },
  ASSIGNED: { label: 'Awaiting driver', tone: 'gray', filter: 'active', screen: 'TripDriverAssigned' },
  ACCEPTED: { label: 'Accepted', tone: 'blue', filter: 'active', screen: 'TripAccepted' },
  IN_TRANSIT: { label: 'In transit', tone: 'blue', filter: 'active', screen: 'LiveTracking' },
  DELIVERED: { label: 'POD pending', tone: 'orange', filter: 'pod', screen: 'TripArrived' },
  COMPLETED: { label: 'Completed', tone: 'green', filter: 'completed', screen: 'TripCompleted' },
  CANCELLED: { label: 'Cancelled', tone: 'red', filter: 'cancelled', screen: 'TripReview' },
  REJECTED: { label: 'Rejected', tone: 'red', filter: 'cancelled', screen: 'TripReview' },
};

/** Unknown status (e.g. added later in the backend): plain grey chip, review screen. */
export const getTripStatus = status =>
  TRIP_STATUS[status] ?? { label: status, tone: 'gray', filter: 'active', screen: 'TripReview' };

/** Trips tabs and the GET /bookings/me query for each. */
export const TRIP_FILTERS = [
  { key: 'active', label: 'Active', query: { group: 'active' } },
  { key: 'pod', label: 'Pending POD', query: { status: 'DELIVERED' } },
  { key: 'completed', label: 'Completed', query: { status: 'COMPLETED' } },
  { key: 'cancelled', label: 'Cancelled', query: { group: 'cancelled' } },
];

/* ── Formatting ─────────────────────────────────────────────── */

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** "SHAH ALAM" → "Shah Alam" */
export const titleCase = (value = '') =>
  value.toLowerCase().replace(/(^|[\s_])\w/g, match => match.toUpperCase()).replace(/_/g, ' ');

/** "9:00 AM" */
export const formatTime = value => {
  const date = new Date(value);
  const hours = date.getHours();
  return `${hours % 12 || 12}:${String(date.getMinutes()).padStart(2, '0')} ${hours < 12 ? 'AM' : 'PM'}`;
};

/** "8 Dec, 9:00 AM" (device time zone); null when there is no date. */
export const formatShortDateTime = value => {
  if (!value) {
    return null;
  }
  const date = new Date(value);
  return `${date.getDate()} ${MONTHS[date.getMonth()]}, ${formatTime(date)}`;
};

/** 1850, "MYR" → "RM 1,850.00"; null when there is no price yet. */
export const formatPrice = (amount, currency) => {
  if (amount === null || amount === undefined) {
    return null;
  }
  const symbol = currency === 'MYR' ? 'RM' : currency ?? '';
  const text = Number(amount).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return `${symbol} ${text}`.trim();
};

/** "12 t · Pallet" */
export const formatLoad = load => `${load.tonnage} t · ${titleCase(load.goodsType)}`;

/** "Ahmad Rizal" → "AR" */
export const initials = (name = '') =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map(word => word[0].toUpperCase())
    .join('');

/* ── Booking → view data ────────────────────────────────────── */

/** Booking (API) → TripCard data. */
export const toTripCard = booking => ({
  id: booking.id,
  code: booking.bookingCode,
  status: booking.status,
  from: { city: titleCase(booking.from?.city), address: booking.from?.subtitle },
  to: { city: titleCase(booking.to?.city), address: booking.to?.subtitle },
  date: formatShortDateTime(booking.loadingAt),
  load: formatLoad(booking.load),
});

/** Booking driver (API) → PersonCard person. */
export const toDriverPerson = driver => ({
  initials: initials(driver?.name),
  name: driver?.name ?? 'Driver not assigned',
  meta: 'Driver',
  phone: driver?.phone ?? null,
});

/** Booking (API) → TripSummaryCard data. */
export const toTripSummary = booking => ({
  fromCity: titleCase(booking.from?.city),
  toCity: titleCase(booking.to?.city),
  pickupTime: formatShortDateTime(booking.loadingAt),
  load: formatLoad(booking.load),
  price: formatPrice(booking.pricing?.price, booking.pricing?.currency),
});

// When each progress step was reached (booking.dates).
const STEP_DATES = {
  PLANNER_REVIEW: 'confirmedAt',
  DRIVER_ASSIGNED: 'assignedAt',
  TRIP_ACCEPTED: 'acceptedAt',
  IN_TRANSIT: 'startedAt',
  DELIVERED: 'deliveredAt',
};

const CLOSED = {
  CANCELLED: { label: 'Booking cancelled', dateKey: 'cancelledAt', reasonKey: 'cancelReason' },
  REJECTED: { label: 'Booking rejected', dateKey: 'rejectedAt', reasonKey: 'rejectionReason' },
};

/**
 * Booking (API) → Timeline steps: "Request submitted", then the backend's
 * progress steps with the time each was reached. A cancelled / rejected
 * booking ends with that step (and its reason) instead of the upcoming ones.
 */
export const toTimeline = booking => {
  const submitted = {
    label: 'Request submitted',
    meta: formatShortDateTime(booking.dates?.createdAt),
    status: 'done',
  };
  const closed = CLOSED[booking.status];
  const steps = (booking.progress ?? [])
    .filter(step => !closed || step.state === 'done')
    .map(step => ({
      label: step.title,
      description: step.description,
      meta: step.state === 'done' ? formatShortDateTime(booking.dates?.[STEP_DATES[step.key]]) : undefined,
      status: step.state === 'done' ? 'done' : step.state === 'current' ? 'current' : 'todo',
    }));
  if (closed) {
    steps.push({
      label: closed.label,
      meta: formatShortDateTime(booking.dates?.[closed.dateKey]),
      description: booking[closed.reasonKey] ?? undefined,
      status: 'current',
    });
  }
  return [submitted, ...steps];
};

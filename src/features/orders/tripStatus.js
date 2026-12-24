export const TRIP_STATUS = {
  PENDING_REVIEW: {
    label: 'Under review',
    tone: 'orange',
    filter: 'active',
    screen: 'TripReview',
  },
  CONFIRMED: {
    label: 'Price confirmed',
    tone: 'green',
    filter: 'active',
    screen: 'TripDriverAssigned',
  },
  ASSIGNED: {
    label: 'Awaiting driver',
    tone: 'gray',
    filter: 'active',
    screen: 'TripDriverAssigned',
  },
  ACCEPTED: {
    label: 'Accepted',
    tone: 'blue',
    filter: 'active',
    screen: 'TripAccepted',
  },
  IN_TRANSIT: {
    label: 'In transit',
    tone: 'blue',
    filter: 'active',
    screen: 'LiveTracking',
  },
  DELIVERED: {
    label: 'POD pending',
    tone: 'orange',
    filter: 'pod',
    screen: 'TripArrived',
  },
  COMPLETED: {
    label: 'Completed',
    tone: 'green',
    filter: 'completed',
    screen: 'TripCompleted',
  },
  CANCELLED: {
    label: 'Cancelled',
    tone: 'red',
    filter: 'cancelled',
    screen: 'TripReview',
  },
  REJECTED: {
    label: 'Rejected',
    tone: 'red',
    filter: 'cancelled',
    screen: 'TripReview',
  },
};

export const getTripStatus = status =>
  TRIP_STATUS[status] ?? {
    label: status,
    tone: 'gray',
    filter: 'active',
    screen: 'TripReview',
  };

export const TRIP_FILTERS = [
  { key: 'active', label: 'Active', query: { group: 'active' } },
  { key: 'pod', label: 'Pending POD', query: { status: 'DELIVERED' } },
  { key: 'completed', label: 'Completed', query: { status: 'COMPLETED' } },
  { key: 'cancelled', label: 'Cancelled', query: { group: 'cancelled' } },
];

const MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

export const titleCase = (value = '') =>
  value
    .toLowerCase()
    .replace(/(^|[\s_])\w/g, match => match.toUpperCase())
    .replace(/_/g, ' ');

export const formatTime = value => {
  const date = new Date(value);
  const hours = date.getHours();
  return `${hours % 12 || 12}:${String(date.getMinutes()).padStart(2, '0')} ${
    hours < 12 ? 'AM' : 'PM'
  }`;
};

export const formatShortDateTime = value => {
  if (!value) {
    return null;
  }
  const date = new Date(value);
  return `${date.getDate()} ${MONTHS[date.getMonth()]}, ${formatTime(date)}`;
};

export const formatPrice = (amount, currency) => {
  if (amount === null || amount === undefined) {
    return null;
  }
  const symbol = currency === 'MYR' ? 'RM' : currency ?? '';
  const text = Number(amount).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return `${symbol} ${text}`.trim();
};

export const formatLoad = load =>
  `${load.tonnage} t · ${titleCase(load.goodsType)}`;

export const initials = (name = '') =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map(word => word[0].toUpperCase())
    .join('');

export const toTripCard = booking => ({
  id: booking.id,
  code: booking.bookingCode,
  status: booking.status,
  from: {
    city: titleCase(booking.from?.city),
    address: booking.from?.subtitle,
  },
  to: { city: titleCase(booking.to?.city), address: booking.to?.subtitle },
  date: formatShortDateTime(booking.loadingAt),
  load: formatLoad(booking.load),
});

export const toDriverPerson = driver => ({
  initials: initials(driver?.name),
  name: driver?.name ?? 'Driver not assigned',
  meta: 'Driver',
  phone: driver?.phone ?? null,
});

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
  CANCELLED: {
    label: 'Booking cancelled',
    dateKey: 'cancelledAt',
    reasonKey: 'cancelReason',
  },
  REJECTED: {
    label: 'Booking rejected',
    dateKey: 'rejectedAt',
    reasonKey: 'rejectionReason',
  },
};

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
      meta:
        step.state === 'done'
          ? formatShortDateTime(booking.dates?.[STEP_DATES[step.key]])
          : undefined,
      status:
        step.state === 'done'
          ? 'done'
          : step.state === 'current'
          ? 'current'
          : 'todo',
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

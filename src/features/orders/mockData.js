/*
 * Booking schedule helpers (loading date & time slots).
 *
 * Trips come from the booking API (services/orderService.js, hooks.js),
 * so there is no trip data here.
 */

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const LOADING_HOURS = [9, 14]; // 9:00 AM, 2:00 PM
const SCHEDULE_DAYS = 3;

/** "9:00 AM" / "2:30 PM" */
const formatTime = date => {
  const hours = date.getHours();
  const minutes = String(date.getMinutes()).padStart(2, '0');
  return `${hours % 12 || 12}:${minutes} ${hours < 12 ? 'AM' : 'PM'}`;
};

/** ISO date-time → "Mon, 15 Dec 2026 · 9:00 AM" (device time zone). */
export const formatLoadingAt = loadingAt => {
  const date = new Date(loadingAt);
  return `${DAYS[date.getDay()]}, ${date.getDate()} ${MONTHS[date.getMonth()]} ${date.getFullYear()} · ${formatTime(date)}`;
};

/**
 * Loading slots for the next days.
 * Each slot: { label: "Mon, 15 Dec 2026 · 9:00 AM", loadingAt: ISO date-time for the API }.
 */
export const getScheduleOptions = (from = new Date()) =>
  Array.from({ length: SCHEDULE_DAYS }, (_, index) =>
    LOADING_HOURS.map(hour => {
      const date = new Date(from.getFullYear(), from.getMonth(), from.getDate() + index + 1, hour);
      return { label: formatLoadingAt(date), loadingAt: date.toISOString() };
    }),
  ).flat();

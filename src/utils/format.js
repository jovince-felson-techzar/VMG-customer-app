/** Shown for a field with no value. */
export const EMPTY_VALUE = '—';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const toDate = value => {
  const date = value ? new Date(value) : null;
  return date && !Number.isNaN(date.getTime()) ? date : null;
};

/** "2026-12-03T08:12:00Z" → "3 Dec" */
export const formatDayMonth = value => {
  const date = toDate(value);
  return date ? `${date.getDate()} ${MONTHS[date.getMonth()]}` : EMPTY_VALUE;
};

/** "2026-12-03T08:12:00Z" → "3 Dec 2026" */
export const formatDate = value => {
  const date = toDate(value);
  return date ? `${formatDayMonth(date)} ${date.getFullYear()}` : EMPTY_VALUE;
};

/** "2026-12-03T08:12:00Z" → "3 Dec 2026, 4:12 PM" (device time zone) */
export const formatDateTime = value => {
  const date = toDate(value);
  if (!date) {
    return EMPTY_VALUE;
  }
  const hours = date.getHours();
  const minutes = String(date.getMinutes()).padStart(2, '0');
  return `${formatDate(date)}, ${hours % 12 || 12}:${minutes} ${hours < 12 ? 'AM' : 'PM'}`;
};

/** "Good morning" / "Good afternoon" / "Good evening" for the current time. */
export const greeting = (date = new Date()) => {
  const hour = date.getHours();
  if (hour < 12) {
    return 'Good morning';
  }
  return hour < 18 ? 'Good afternoon' : 'Good evening';
};

/** Value or "—" when empty. */
export const orEmpty = value =>
  value === undefined || value === null || value === '' ? EMPTY_VALUE : String(value);

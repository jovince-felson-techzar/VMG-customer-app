export const EMPTY_VALUE = '—';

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

const toDate = value => {
  const date = value ? new Date(value) : null;
  return date && !Number.isNaN(date.getTime()) ? date : null;
};

export const formatDayMonth = value => {
  const date = toDate(value);
  return date ? `${date.getDate()} ${MONTHS[date.getMonth()]}` : EMPTY_VALUE;
};

export const formatDate = value => {
  const date = toDate(value);
  return date ? `${formatDayMonth(date)} ${date.getFullYear()}` : EMPTY_VALUE;
};

export const formatDateTime = value => {
  const date = toDate(value);
  if (!date) {
    return EMPTY_VALUE;
  }
  const hours = date.getHours();
  const minutes = String(date.getMinutes()).padStart(2, '0');
  return `${formatDate(date)}, ${hours % 12 || 12}:${minutes} ${
    hours < 12 ? 'AM' : 'PM'
  }`;
};

export const greeting = (date = new Date()) => {
  const hour = date.getHours();
  if (hour < 12) {
    return 'Good morning';
  }
  return hour < 18 ? 'Good afternoon' : 'Good evening';
};

export const orEmpty = value =>
  value === undefined || value === null || value === ''
    ? EMPTY_VALUE
    : String(value);

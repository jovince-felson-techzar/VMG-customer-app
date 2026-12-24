const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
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
const LOADING_HOURS = [9, 14];
const SCHEDULE_DAYS = 3;

const formatTime = date => {
  const hours = date.getHours();
  const minutes = String(date.getMinutes()).padStart(2, '0');
  return `${hours % 12 || 12}:${minutes} ${hours < 12 ? 'AM' : 'PM'}`;
};

export const formatLoadingAt = loadingAt => {
  const date = new Date(loadingAt);
  return `${DAYS[date.getDay()]}, ${date.getDate()} ${
    MONTHS[date.getMonth()]
  } ${date.getFullYear()} · ${formatTime(date)}`;
};

export const getScheduleOptions = (from = new Date()) =>
  Array.from({ length: SCHEDULE_DAYS }, (_, index) =>
    LOADING_HOURS.map(hour => {
      const date = new Date(
        from.getFullYear(),
        from.getMonth(),
        from.getDate() + index + 1,
        hour,
      );
      return { label: formatLoadingAt(date), loadingAt: date.toISOString() };
    }),
  ).flat();

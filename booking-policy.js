export const WINTER_DISCOUNT = 20;

export const BOOKING_START_TIMES = Object.freeze({
  0: Object.freeze(["08:00", "11:00", "14:00"]),
  6: Object.freeze(["14:00", "13:30", "14:30"])
});

const DATE_START_TIMES = Object.freeze({
  '2026-11-21': Object.freeze(["13:00"])
});

const NOVEMBER_AFTERNOON_STARTS = Object.freeze([
  "13:00", "13:30", "14:00", "14:30", "15:00", "15:30",
  "16:00", "16:30", "17:00", "17:30", "18:00"
]);

export function hasAfternoonSchedule(date) {
  return date >= '2026-11-23' && date < '2026-11-29';
}

const winterWeekendStarts = {
  6: Object.freeze(["13:30", "15:00"]),
  0: Object.freeze(["08:00", "10:00", "12:00", "14:00"])
};

export function winterWeekendSchedule(date) {
  return date >= '2026-11-29' && date <= '2027-01-31';
}

export function bookingStartTimes(date) {
  if (winterWeekendSchedule(date)) return winterWeekendStarts[weekday(date)] || [];
  if (hasAfternoonSchedule(date)) return NOVEMBER_AFTERNOON_STARTS;
  return DATE_START_TIMES[date] || BOOKING_START_TIMES[weekday(date)] || [];
}

const weekday = date => new Date(date + 'T12:00:00Z').getUTCDay();

export function bookingDayClosed(date) {
  return bookingStartTimes(date).length === 0;
}

export function winterOfferEligible(date) {
  return date >= '2026-11-09' && date <= '2027-02-28' &&
    [1, 2, 3].includes(weekday(date)) && !bookingDayClosed(date);
}

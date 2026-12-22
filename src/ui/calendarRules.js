// Rules of the Calendar, without React so they can be tested on their own.

const utc = (d) => Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())

/** Whole days from one date to another (negative if it already passed). Clock changes do not affect it. */
export const daysBetween = (from, to) => Math.round((utc(to) - utc(from)) / 86400000)

/** How far a day is, in the unit a person would use, ready for Intl.RelativeTimeFormat: [9, 'day'], [-3, 'month']… */
export function distance(from, to) {
  const days = daysBetween(from, to)
  if (Math.abs(days) < 60) return [days, 'day']
  const months = (to.getFullYear() - from.getFullYear()) * 12 + to.getMonth() - from.getMonth()
  if (Math.abs(months) < 24) return [months, 'month']
  return [Math.trunc(months / 12), 'year']
}

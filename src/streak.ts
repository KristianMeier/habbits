/** Calendar arithmetic in UTC, where every day exists and is 24 hours long. */
function previousDay(day: string): string {
  const [year, month, date] = day.split('-').map(Number)
  const previous = new Date(Date.UTC(year, month - 1, date - 1))
  const mm = String(previous.getUTCMonth() + 1).padStart(2, '0')
  const dd = String(previous.getUTCDate()).padStart(2, '0')
  return `${previous.getUTCFullYear()}-${mm}-${dd}`
}

/** Consecutive done days ending today, or yesterday if today is not done yet. */
export function currentStreak(doneOn: string[], today: string): number {
  const done = new Set(doneOn)
  let day = done.has(today) ? today : previousDay(today)
  let streak = 0
  while (done.has(day)) {
    streak++
    day = previousDay(day)
  }
  return streak
}

/** Longest run of consecutive done days ever. */
export function bestStreak(doneOn: string[]): number {
  let best = 0
  let run = 0
  let last = ''
  for (const day of [...new Set(doneOn)].sort()) {
    run = previousDay(day) === last ? run + 1 : 1
    best = Math.max(best, run)
    last = day
  }
  return best
}

import { afterEach, describe, expect, it, vi } from 'vitest'
import { bestStreak, currentStreak } from './streak'

afterEach(() => vi.unstubAllEnvs())

describe('currentStreak', () => {
  it.each([
    ['nothing done', [], '2026-03-10', 0],
    ['only today', ['2026-03-10'], '2026-03-10', 1],
    ['ending today', ['2026-03-09', '2026-03-10'], '2026-03-10', 2],
    ['ending yesterday', ['2026-03-08', '2026-03-09'], '2026-03-10', 2],
    ['broken two days ago', ['2026-03-07', '2026-03-08'], '2026-03-10', 0],
    ['a gap before today', ['2026-03-07', '2026-03-08', '2026-03-10'], '2026-03-10', 1],
    ['unsorted with duplicates', ['2026-03-10', '2026-03-09', '2026-03-10'], '2026-03-10', 2],
    ['a future day', ['2026-03-10', '2026-03-11'], '2026-03-10', 1],
    ['month end', ['2026-04-30', '2026-05-01'], '2026-05-01', 2],
    ['year end', ['2025-12-31', '2026-01-01'], '2026-01-01', 2],
    ['leap day', ['2028-02-28', '2028-02-29', '2028-03-01'], '2028-03-01', 3],
    ['non-leap February', ['2026-02-28', '2026-03-01'], '2026-03-01', 2],
  ])('%s', (_name, doneOn, today, expected) => {
    expect(currentStreak(doneOn, today)).toBe(expected)
  })
})

describe('bestStreak', () => {
  it.each([
    ['nothing done', [], 0],
    ['single day', ['2026-03-10'], 1],
    ['an earlier longer run', ['2026-01-01', '2026-01-02', '2026-01-03', '2026-03-10'], 3],
    ['a later longer run', ['2026-01-01', '2026-03-09', '2026-03-10'], 2],
    ['unsorted with duplicates', ['2026-01-01', '2025-12-30', '2025-12-31', '2025-12-31'], 3],
    ['leap day', ['2028-02-28', '2028-02-29', '2028-03-01'], 3],
  ])('%s', (_name, doneOn, expected) => {
    expect(bestStreak(doneOn)).toBe(expected)
  })
})

// Includes a zone changing at midnight and one that skipped a whole local day (Samoa, 2011-12-30).
it.each([
  ['Europe/Copenhagen', ['2026-03-28', '2026-03-29', '2026-03-30'], 23],
  ['Europe/Copenhagen', ['2026-10-24', '2026-10-25', '2026-10-26'], 25],
  ['America/Sao_Paulo', ['2018-11-03', '2018-11-04', '2018-11-05'], 23],
  ['Pacific/Apia', ['2011-12-29', '2011-12-30', '2011-12-31'], 0],
])('is right across clock changes in %s %j', (zone, days, hours) => {
  vi.stubEnv('TZ', zone)
  // Guard: the zone really is active, so the middle day is not 24 hours long.
  const [year, month, date] = days[1].split('-').map(Number)
  const length = +new Date(year, month - 1, date + 1) - +new Date(year, month - 1, date)
  expect(length / 3_600_000).toBe(hours)

  expect(currentStreak(days, days[2])).toBe(3)
  expect(bestStreak(days)).toBe(3)
})

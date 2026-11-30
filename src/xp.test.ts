import { expect, it } from 'vitest'
import { levelProgress, totalXp } from './xp'

const habit = (id: string, ...doneOn: string[]) => ({ id, name: id, doneOn })

it('has no XP without completed days', () => {
  expect(totalXp([])).toBe(0)
  expect(totalXp([habit('a')])).toBe(0)
})

it('gives 10 XP per completed day, summed over all habits', () => {
  expect(totalXp([habit('a', '2026-01-01', '2026-01-02'), habit('b', '2026-01-01')])).toBe(30)
})

it('counts duplicate days once', () => {
  expect(totalXp([habit('a', '2026-01-01', '2026-01-01')])).toBe(10)
})

it.each([
  [0, 1, 0, 50],
  [40, 1, 40, 50],
  [49, 1, 49, 50],
  [50, 2, 0, 100],
  [149, 2, 99, 100],
  [150, 3, 0, 150],
  [299, 3, 149, 150],
  [300, 4, 0, 200],
])('%i XP is level %i with %i of %i XP', (xp, level, current, needed) => {
  expect(levelProgress(xp)).toEqual({ level, current, needed })
})

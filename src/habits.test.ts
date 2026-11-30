import { expect, it } from 'vitest'
import { dayKey } from './date'
import { addHabit, toggleDone } from './habits'

it('ignores blank names', () => {
  expect(addHabit([], '   ')).toEqual([])
})

it('toggles a day on and off', () => {
  const [habit] = addHabit([], 'Read')
  const on = toggleDone([habit], habit.id, '2026-01-01')
  expect(on[0].doneOn).toEqual(['2026-01-01'])
  expect(toggleDone(on, habit.id, '2026-01-01')[0].doneOn).toEqual([])
})

it('uses the local calendar day', () => {
  expect(dayKey(new Date(2026, 0, 5, 23, 59))).toBe('2026-01-05')
})

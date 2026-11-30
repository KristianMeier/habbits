import { expect, it } from 'vitest'
import { dayKey } from './date'
import { addHabit, deleteHabit, renameHabit, restoreHabit, toggleDone } from './habits'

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

const habit = (id: string) => ({ id, name: id, doneOn: ['2026-01-01'] })

it('renames only the chosen habit, trims the name and keeps history', () => {
  expect(renameHabit([habit('a'), habit('b')], 'b', '  Run ')).toEqual([
    habit('a'),
    { id: 'b', name: 'Run', doneOn: ['2026-01-01'] },
  ])
})

it('rejects a blank new name', () => {
  expect(renameHabit([habit('a')], 'a', '   ')).toEqual([habit('a')])
})

it.each([0, 1, 2])('deletes and restores the habit at position %i', (index) => {
  const habits = [habit('a'), habit('b'), habit('c')]
  const rest = deleteHabit(habits, habits[index].id)
  expect(rest).toEqual(habits.filter((_, i) => i !== index))
  expect(restoreHabit(rest, habits[index], index)).toEqual(habits)
})

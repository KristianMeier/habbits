import type { Habit } from './habits'

const KEY = 'habbits.v1'

function isHabit(value: unknown): value is Habit {
  if (typeof value !== 'object' || value === null) return false
  const habit = value as Record<string, unknown>
  return (
    typeof habit.id === 'string' &&
    typeof habit.name === 'string' &&
    Array.isArray(habit.doneOn) &&
    habit.doneOn.every((day) => typeof day === 'string')
  )
}

export function loadHabits(): Habit[] {
  try {
    const data: unknown = JSON.parse(localStorage.getItem(KEY) ?? '[]')
    return Array.isArray(data) ? data.filter(isHabit) : []
  } catch {
    return []
  }
}

export function saveHabits(habits: Habit[]): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(habits))
  } catch {
    // Storage can be full or blocked; the app still works for this visit.
  }
}

export interface Habit {
  id: string
  name: string
  /** Days (YYYY-MM-DD, local time) the habit was completed. */
  doneOn: string[]
}

export function addHabit(habits: Habit[], name: string): Habit[] {
  const trimmed = name.trim()
  if (!trimmed) return habits
  return [...habits, { id: crypto.randomUUID(), name: trimmed, doneOn: [] }]
}

export function toggleDone(habits: Habit[], id: string, day: string): Habit[] {
  return habits.map((habit) => {
    if (habit.id !== id) return habit
    const doneOn = habit.doneOn.includes(day)
      ? habit.doneOn.filter((d) => d !== day)
      : [...habit.doneOn, day]
    return { ...habit, doneOn }
  })
}

export function renameHabit(habits: Habit[], id: string, name: string): Habit[] {
  const trimmed = name.trim()
  if (!trimmed) return habits
  return habits.map((habit) => (habit.id === id ? { ...habit, name: trimmed } : habit))
}

export function deleteHabit(habits: Habit[], id: string): Habit[] {
  return habits.filter((habit) => habit.id !== id)
}

/** Puts a deleted habit back at `index`, the position it had before it was deleted. */
export function restoreHabit(habits: Habit[], habit: Habit, index: number): Habit[] {
  return [...habits.slice(0, index), habit, ...habits.slice(index)]
}

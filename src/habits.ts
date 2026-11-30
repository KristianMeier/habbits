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

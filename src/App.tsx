import { useEffect, useRef, useState, type FormEvent } from 'react'
import { HabitCard } from './components/HabitCard'
import { LevelBar } from './components/LevelBar'
import { UndoDelete } from './components/UndoDelete'
import { dayKey } from './date'
import { addHabit, deleteHabit, renameHabit, restoreHabit, toggleDone, type Habit } from './habits'
import { loadHabits, saveHabits } from './storage'

export function App() {
  const [habits, setHabits] = useState(loadHabits)
  const [name, setName] = useState('')
  // Newest last. Undoing in that order is what makes each saved index correct.
  const [deleted, setDeleted] = useState<{ habit: Habit; index: number }[]>([])
  const list = useRef<HTMLUListElement>(null)
  const lastDeleted = deleted.at(-1)
  const today = dayKey()

  useEffect(() => saveHabits(habits), [habits])

  function submit(event: FormEvent) {
    event.preventDefault()
    setHabits(addHabit(habits, name))
    setName('')
  }

  function remove(habit: Habit, index: number) {
    setHabits(deleteHabit(habits, habit.id))
    setDeleted([...deleted, { habit, index }])
  }

  function undo() {
    if (!lastDeleted) return
    setHabits(restoreHabit(habits, lastDeleted.habit, lastDeleted.index))
    setDeleted(deleted.slice(0, -1))
    list.current?.focus({ preventScroll: true })
  }

  return (
    <main>
      <header>
        <h1>Habbits</h1>
        <p>Small habits. Big streaks.</p>
        <LevelBar habits={habits} />
      </header>
      <form onSubmit={submit}>
        <input
          aria-label="New habit"
          placeholder="Drink water"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
        <button type="submit">Add</button>
      </form>
      {habits.length === 0 && <p className="empty">Add your first habit to get started.</p>}
      <UndoDelete habit={lastDeleted?.habit} onUndo={undo} />
      <ul ref={list} tabIndex={-1} aria-label="Habits">
        {habits.map((habit, index) => (
          <HabitCard
            key={habit.id}
            habit={habit}
            today={today}
            onToggle={() => setHabits(toggleDone(habits, habit.id, today))}
            onRename={(newName) => setHabits(renameHabit(habits, habit.id, newName))}
            onDelete={() => remove(habit, index)}
          />
        ))}
      </ul>
    </main>
  )
}

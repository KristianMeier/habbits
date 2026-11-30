import { useEffect, useState, type FormEvent } from 'react'
import { HabitCard } from './components/HabitCard'
import { LevelBar } from './components/LevelBar'
import { dayKey } from './date'
import { addHabit, toggleDone } from './habits'
import { loadHabits, saveHabits } from './storage'

export function App() {
  const [habits, setHabits] = useState(loadHabits)
  const [name, setName] = useState('')
  const today = dayKey()

  useEffect(() => saveHabits(habits), [habits])

  function submit(event: FormEvent) {
    event.preventDefault()
    setHabits(addHabit(habits, name))
    setName('')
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
      <ul>
        {habits.map((habit) => (
          <HabitCard
            key={habit.id}
            habit={habit}
            today={today}
            onToggle={() => setHabits(toggleDone(habits, habit.id, today))}
          />
        ))}
      </ul>
    </main>
  )
}

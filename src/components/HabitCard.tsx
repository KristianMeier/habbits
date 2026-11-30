import type { Habit } from '../habits'
import { bestStreak, currentStreak } from '../streak'

interface Props {
  habit: Habit
  today: string
  onToggle: () => void
}

const days = (count: number) => `${count} ${count === 1 ? 'day' : 'days'}`

export function HabitCard({ habit, today, onToggle }: Props) {
  const done = habit.doneOn.includes(today)
  const current = currentStreak(habit.doneOn, today)
  return (
    <li className={done ? 'card done' : 'card'}>
      <label>
        <input type="checkbox" checked={done} onChange={onToggle} />
        <span className="name">{habit.name}</span>
      </label>
      <p className="streak">
        {current > 0 && <span>{`Current streak: ${days(current)}`}</span>}
        <span>{`Best streak: ${days(bestStreak(habit.doneOn))}`}</span>
      </p>
    </li>
  )
}

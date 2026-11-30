import type { Habit } from '../habits'

interface Props {
  habit: Habit
  today: string
  onToggle: () => void
}

export function HabitCard({ habit, today, onToggle }: Props) {
  const done = habit.doneOn.includes(today)
  return (
    <li className={done ? 'card done' : 'card'}>
      <label>
        <input type="checkbox" checked={done} onChange={onToggle} />
        <span className="name">{habit.name}</span>
      </label>
    </li>
  )
}

import { useState } from 'react'
import type { Habit } from '../habits'
import { RenameForm } from './RenameForm'

interface Props {
  habit: Habit
  today: string
  onToggle: () => void
  onRename: (name: string) => void
  onDelete: () => void
}

export function HabitCard({ habit, today, onToggle, onRename, onDelete }: Props) {
  const [mode, setMode] = useState<'initial' | 'renaming' | 'closed'>('initial')

  if (mode === 'renaming') {
    const save = (name: string) => {
      onRename(name)
      setMode('closed')
    }
    return (
      <li className="card">
        <RenameForm name={habit.name} onSave={save} onCancel={() => setMode('closed')} />
      </li>
    )
  }

  const done = habit.doneOn.includes(today)
  return (
    <li className={done ? 'card done' : 'card'}>
      <label>
        <input type="checkbox" checked={done} onChange={onToggle} />
        <span className="name">{habit.name}</span>
      </label>
      <div className="actions">
        <button
          type="button"
          aria-label={`Rename ${habit.name}`}
          // Give keyboard users their place back when the form closes.
          autoFocus={mode === 'closed'}
          onClick={() => setMode('renaming')}
        >
          Rename
        </button>
        <button type="button" aria-label={`Delete ${habit.name}`} onClick={onDelete}>
          Delete
        </button>
      </div>
    </li>
  )
}

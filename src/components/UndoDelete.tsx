import type { Habit } from '../habits'

interface Props {
  habit: Habit | undefined
  onUndo: () => void
}

/** Always rendered, so screen readers announce the message when it appears. */
export function UndoDelete({ habit, onUndo }: Props) {
  return (
    <div role="status">
      {habit && (
        <p className="undo" key={habit.id}>
          <span>Deleted {habit.name}.</span>
          <button type="button" aria-label={`Undo delete ${habit.name}`} autoFocus onClick={onUndo}>
            Undo
          </button>
        </p>
      )}
    </div>
  )
}

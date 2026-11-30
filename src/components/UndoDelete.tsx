import type { Habit } from '../habits'

interface Props {
  habit: Habit | undefined
  onUndo: () => void
}

// autoFocus would scroll the page up to the message, away from the list position.
// Defined outside the component so it runs only when the button appears.
function focusInPlace(button: HTMLButtonElement | null) {
  button?.focus({ preventScroll: true })
}

/** Always rendered, so screen readers announce the message when it appears. */
export function UndoDelete({ habit, onUndo }: Props) {
  return (
    <div role="status" className="undo-bar">
      {habit && (
        <p className="undo" key={habit.id}>
          <span>Deleted {habit.name}.</span>
          <button type="button" aria-label={`Undo delete ${habit.name}`} ref={focusInPlace} onClick={onUndo}>
            Undo
          </button>
        </p>
      )}
    </div>
  )
}

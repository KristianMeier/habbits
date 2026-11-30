import { useState, type FormEvent, type KeyboardEvent } from 'react'

interface Props {
  name: string
  onSave: (name: string) => void
  onCancel: () => void
}

export function RenameForm({ name, onSave, onCancel }: Props) {
  const [draft, setDraft] = useState(name)
  const [rejected, setRejected] = useState(false)

  function submit(event: FormEvent) {
    event.preventDefault()
    if (draft.trim()) onSave(draft)
    else setRejected(true)
  }

  function cancelOnEscape(event: KeyboardEvent) {
    // While composing (IME), Escape only closes the suggestions.
    if (event.key === 'Escape' && !event.nativeEvent.isComposing) onCancel()
  }

  return (
    <form onSubmit={submit} onKeyDown={cancelOnEscape}>
      <input
        aria-label={`New name for ${name}`}
        aria-invalid={rejected}
        autoFocus
        value={draft}
        onChange={(event) => {
          setDraft(event.target.value)
          setRejected(false)
        }}
      />
      <button type="submit">Save</button>
      {rejected && <p role="alert">Enter a name.</p>}
    </form>
  )
}

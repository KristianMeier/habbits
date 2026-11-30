import { fireEvent, render, screen } from '@testing-library/react'
import { beforeEach, expect, it, vi } from 'vitest'
import { App } from './App'
import { dayKey } from './date'
import { loadHabits, saveHabits } from './storage'

const start = ['Read', 'Run', 'Draw'].map((name) => ({ id: name, name, doneOn: [dayKey()] }))
const button = (name: string) => screen.getByRole('button', { name })
const click = (name: string) => fireEvent.click(button(name))

beforeEach(() => {
  saveHabits(start)
  render(<App />)
})

function startRename(value: string) {
  click('Rename Run')
  const input = screen.getByLabelText('New name for Run')
  expect(input).toHaveFocus()
  fireEvent.change(input, { target: { value } })
  return input
}

// fireEvent does not submit on Enter; a browser turns Enter into this submit event.
it.each(['Enter', 'Save'])('renames with %s and keeps history', (how) => {
  const input = startRename('Jog')
  if (how === 'Save') click('Save')
  else fireEvent.submit(input)
  expect(button('Rename Jog')).toHaveFocus()
  expect(loadHabits()).toEqual([start[0], { ...start[1], name: 'Jog' }, start[2]])
})

it('cancels a rename with Escape', () => {
  fireEvent.keyDown(startRename('Jog'), { key: 'Escape' })
  expect(button('Rename Run')).toHaveFocus()
  expect(loadHabits()).toEqual(start)
})

it('rejects a blank name and keeps the form open', () => {
  const input = startRename('   ')
  click('Save')
  expect(screen.getByRole('alert')).toBeInTheDocument()
  expect(input).toBeInvalid()
  expect(loadHabits()).toEqual(start)
})

it('restores a deleted habit at its old position, even after adding another', () => {
  click('Delete Run')
  expect(loadHabits()).toEqual([start[0], start[2]])
  expect(button('Undo delete Run')).toHaveFocus()
  fireEvent.change(screen.getByLabelText('New habit'), { target: { value: 'Cook' } })
  click('Add')
  click('Undo delete Run')
  expect(loadHabits().slice(0, 3)).toEqual(start)
  expect(loadHabits()[3].name).toBe('Cook')
  expect(screen.queryByText(/^Deleted/)).not.toBeInTheDocument()
})

it('moves focus for delete and undo without scrolling the page', () => {
  const focus = vi.spyOn(HTMLElement.prototype, 'focus')
  try {
    click('Delete Draw')
    expect(button('Undo delete Draw')).toHaveFocus()
    click('Undo delete Draw')
    expect(screen.getByRole('list')).toHaveFocus()
    expect(focus.mock.calls).toEqual([[{ preventScroll: true }], [{ preventScroll: true }]])
  } finally {
    focus.mockRestore()
  }
})

it('can undo several deletes, newest first', () => {
  click('Delete Read')
  click('Delete Run')
  click('Undo delete Run')
  expect(button('Undo delete Read')).toHaveFocus()
  click('Undo delete Read')
  expect(loadHabits()).toEqual(start)
  expect(screen.getByRole('list')).toHaveFocus()
})

import { fireEvent, render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'
import { App } from './App'

it('adds a habit, checks it off and remembers it', () => {
  const { unmount } = render(<App />)
  fireEvent.change(screen.getByLabelText('New habit'), { target: { value: 'Read' } })
  fireEvent.click(screen.getByRole('button', { name: 'Add' }))
  fireEvent.click(screen.getByRole('checkbox'))
  unmount()
  render(<App />)
  expect(screen.getByRole('checkbox')).toBeChecked()
})

it('survives corrupt storage', () => {
  localStorage.setItem('habbits.v1', '{oops')
  render(<App />)
  expect(screen.getByText(/first habit/)).toBeInTheDocument()
})

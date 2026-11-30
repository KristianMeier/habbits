import { render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'
import { HabitCard } from './HabitCard'

const noop = () => {}

function renderCard(doneOn: string[]) {
  const habit = { id: '1', name: 'Read', doneOn }
  render(<HabitCard habit={habit} today="2026-03-10" onToggle={noop} onRename={noop} onDelete={noop} />)
}

it('shows the current and best streak', () => {
  renderCard(['2026-03-01', '2026-03-02', '2026-03-10'])
  expect(screen.getByText('Current streak: 1 day')).toBeInTheDocument()
  expect(screen.getByText('Best streak: 2 days')).toBeInTheDocument()
})

it('hides the current streak at 0 but keeps the best', () => {
  renderCard(['2026-03-01'])
  expect(screen.queryByText(/Current streak/)).not.toBeInTheDocument()
  expect(screen.getByText('Best streak: 1 day')).toBeInTheDocument()
})

it('renders no streak paragraph on a new habit', () => {
  renderCard([])
  expect(screen.queryByText(/streak/i)).not.toBeInTheDocument()
  expect(screen.queryByRole('paragraph')).not.toBeInTheDocument()
})

it('does not add the streak to the checkbox name', () => {
  renderCard(['2026-03-10'])
  expect(screen.getByRole('checkbox', { name: 'Read' })).toBeInTheDocument()
})

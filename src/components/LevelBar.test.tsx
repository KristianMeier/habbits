import { fireEvent, render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'
import { App } from '../App'

const progress = () => screen.getByRole<HTMLProgressElement>('progressbar')

it('levels up on check and takes the XP back on uncheck', () => {
  const doneOn = ['2020-01-01', '2020-01-02', '2020-01-03', '2020-01-04']
  localStorage.setItem('habbits.v1', JSON.stringify([{ id: 'a', name: 'Read', doneOn }]))
  render(<App />)

  expect(screen.getByText('Level 1')).toBeInTheDocument()
  expect(screen.getByText('40 / 50 XP')).toBeInTheDocument()
  expect(progress()).toHaveAccessibleName('Progress to level 2')
  expect(progress()).toHaveAttribute('aria-valuetext', '40 / 50 XP')
  expect([progress().value, progress().max]).toEqual([40, 50])

  fireEvent.click(screen.getByRole('checkbox'))
  expect(screen.getByText('Level 2')).toBeInTheDocument()
  expect([progress().value, progress().max]).toEqual([0, 100])

  fireEvent.click(screen.getByRole('checkbox'))
  expect(screen.getByText('Level 1')).toBeInTheDocument()
  expect([progress().value, progress().max]).toEqual([40, 50])
})

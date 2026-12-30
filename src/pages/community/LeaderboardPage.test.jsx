import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import LeaderboardPage from './LeaderboardPage.jsx'

describe('LeaderboardPage', () => {
  afterEach(() => cleanup())

  it('renders leaderboard rankings and achievements', () => {
    render(<LeaderboardPage />)
    expect(screen.getByRole('table', { name: 'Learner leaderboard' })).toBeInTheDocument()
    expect(screen.getByRole('region', { name: 'Achievements' })).toBeInTheDocument()
    expect(screen.getByText('Priya Nair')).toBeInTheDocument()
  })
})

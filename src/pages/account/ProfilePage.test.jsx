import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { AuthProvider } from '../../features/auth/AuthContext.jsx'
import { LearningProvider } from '../../features/learning/LearningContext.jsx'
import ProfilePage from './ProfilePage.jsx'

describe('ProfilePage', () => {
  beforeEach(() => localStorage.clear())
  afterEach(() => cleanup())

  it('saves updated profile details to local state', async () => {
    const user = userEvent.setup()
    render(<MemoryRouter><AuthProvider><LearningProvider><ProfilePage /></LearningProvider></AuthProvider></MemoryRouter>)

    await user.clear(screen.getByLabelText('Role / Headline'))
    await user.type(screen.getByLabelText('Role / Headline'), 'Senior Frontend Learner')
    await user.click(screen.getByRole('button', { name: 'Save profile' }))
    expect(screen.getByRole('status')).toHaveTextContent('Profile saved locally.')
  })
})

import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { AuthProvider } from '../../features/auth/AuthContext.jsx'
import { LearningProvider } from '../../features/learning/LearningContext.jsx'
import { CommunityPage, MessagesPage } from './CommunityPages.jsx'

describe('Community and Messages pages', () => {
  beforeEach(() => localStorage.clear())
  afterEach(() => cleanup())

  it('posts a new discussion thread in CommunityPage', async () => {
    const user = userEvent.setup()
    render(<AuthProvider><LearningProvider><CommunityPage /></LearningProvider></AuthProvider>)

    await user.type(screen.getByLabelText('Topic title'), 'How do you organize React folders?')
    await user.click(screen.getByRole('button', { name: /post topic/i }))
    expect(screen.getByText('How do you organize React folders?')).toBeInTheDocument()
  })

  it('sends a message in MessagesPage', async () => {
    const user = userEvent.setup()
    render(<AuthProvider><LearningProvider><MessagesPage /></LearningProvider></AuthProvider>)

    await user.type(screen.getByLabelText('Message'), 'Thanks Maya, uploading my draft today!')
    await user.click(screen.getByRole('button', { name: /send/i }))
    expect(screen.getByText('Thanks Maya, uploading my draft today!')).toBeInTheDocument()
  })
})

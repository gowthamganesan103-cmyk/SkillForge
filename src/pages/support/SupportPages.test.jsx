import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { LearningProvider } from '../../features/learning/LearningContext.jsx'
import { HelpCenterPage, NotFoundPage, SupportPage } from './SupportPages.jsx'

describe('Help, Support, and NotFound pages', () => {
  beforeEach(() => localStorage.clear())
  afterEach(() => cleanup())

  it('filters help articles and submits a demo support ticket', async () => {
    const user = userEvent.setup()
    render(<MemoryRouter><LearningProvider><HelpCenterPage /><SupportPage /><NotFoundPage /></LearningProvider></MemoryRouter>)

    await user.type(screen.getByLabelText('Search help articles'), 'instructor')
    expect(screen.getByText(/creating and publishing instructor courses/i)).toBeInTheDocument()

    await user.type(screen.getByLabelText('Subject'), 'Quiz question')
    await user.type(screen.getByLabelText('Details'), 'Where are quiz scores stored locally?')
    await user.click(screen.getByRole('button', { name: 'Submit ticket' }))
    expect(screen.getByRole('status')).toHaveTextContent(/support ticket logged/i)
    expect(screen.getByText('Page not found')).toBeInTheDocument()
  })
})

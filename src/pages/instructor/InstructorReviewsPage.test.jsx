import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { LearningProvider } from '../../features/learning/LearningContext.jsx'
import InstructorReviewsPage from './InstructorReviewsPage.jsx'

describe('InstructorReviewsPage', () => {
  beforeEach(() => localStorage.clear())
  afterEach(() => cleanup())

  it('posts a reply to a student review', async () => {
    const user = userEvent.setup()
    render(<MemoryRouter><LearningProvider><InstructorReviewsPage /></LearningProvider></MemoryRouter>)

    await user.type(screen.getByLabelText('Reply to Priya Nair'), 'Thank you for the feedback!')
    await user.click(screen.getAllByRole('button', { name: 'Post reply' })[0])
    expect(screen.getByText(/your reply: thank you for the feedback!/i)).toBeInTheDocument()
  })
})

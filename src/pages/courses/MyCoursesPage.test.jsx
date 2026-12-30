import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { LearningProvider } from '../../features/learning/LearningContext.jsx'
import MyCoursesPage from './MyCoursesPage.jsx'

describe('MyCoursesPage', () => {
  beforeEach(() => localStorage.clear())
  afterEach(() => cleanup())

  it('switches between In progress and Completed course tabs', async () => {
    const user = userEvent.setup()
    render(<MemoryRouter><LearningProvider><MyCoursesPage /></LearningProvider></MemoryRouter>)

    expect(screen.getByText('UI Design Fundamentals')).toBeInTheDocument()
    await user.click(screen.getByRole('tab', { name: /completed/i }))
    expect(screen.getByText('No completed courses yet')).toBeInTheDocument()
  })
})

import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { LearningProvider } from '../../features/learning/LearningContext.jsx'
import InstructorCoursesPage from './InstructorCoursesPage.jsx'

describe('InstructorCoursesPage', () => {
  beforeEach(() => localStorage.clear())
  afterEach(() => cleanup())

  it('toggles a course between Published and Draft status', async () => {
    const user = userEvent.setup()
    render(<MemoryRouter><LearningProvider><InstructorCoursesPage /></LearningProvider></MemoryRouter>)

    const unpublishButtons = screen.getAllByRole('button', { name: 'Unpublish' })
    await user.click(unpublishButtons[0])
    expect(screen.getByText('Draft')).toBeInTheDocument()
  })
})

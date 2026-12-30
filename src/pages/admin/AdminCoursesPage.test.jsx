import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { LearningProvider } from '../../features/learning/LearningContext.jsx'
import AdminCoursesPage from './AdminCoursesPage.jsx'

describe('AdminCoursesPage', () => {
  beforeEach(() => localStorage.clear())
  afterEach(() => cleanup())

  it('approves a pending course submission', async () => {
    const user = userEvent.setup()
    render(<MemoryRouter><LearningProvider><AdminCoursesPage /></LearningProvider></MemoryRouter>)

    expect(screen.getByText('Pending Review')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Approve' }))
    expect(screen.queryByText('Pending Review')).not.toBeInTheDocument()
  })
})

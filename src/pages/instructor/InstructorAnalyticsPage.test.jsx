import { cleanup, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, describe, expect, it } from 'vitest'
import { LearningProvider } from '../../features/learning/LearningContext.jsx'
import InstructorAnalyticsPage from './InstructorAnalyticsPage.jsx'

describe('InstructorAnalyticsPage', () => {
  afterEach(() => cleanup())

  it('displays earnings summary, enrollment bars, and students table', () => {
    render(<MemoryRouter><LearningProvider><InstructorAnalyticsPage /></LearningProvider></MemoryRouter>)
    expect(screen.getByRole('heading', { name: /students & earnings/i })).toBeInTheDocument()
    expect(screen.getByRole('table', { name: 'Enrolled students' })).toBeInTheDocument()
  })
})

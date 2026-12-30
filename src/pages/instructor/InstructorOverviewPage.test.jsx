import { cleanup, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, describe, expect, it } from 'vitest'
import { LearningProvider } from '../../features/learning/LearningContext.jsx'
import InstructorOverviewPage from './InstructorOverviewPage.jsx'

describe('InstructorOverviewPage', () => {
  afterEach(() => cleanup())

  it('renders instructor KPIs and management links', () => {
    render(<MemoryRouter><LearningProvider><InstructorOverviewPage /></LearningProvider></MemoryRouter>)
    expect(screen.getByRole('heading', { name: 'Instructor overview' })).toBeInTheDocument()
    expect(screen.getByRole('region', { name: 'Instructor metrics' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /create course/i })).toHaveAttribute('href', '/instructor/courses/new')
  })
})

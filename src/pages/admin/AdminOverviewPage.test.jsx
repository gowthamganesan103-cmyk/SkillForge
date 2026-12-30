import { cleanup, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, describe, expect, it } from 'vitest'
import { LearningProvider } from '../../features/learning/LearningContext.jsx'
import AdminOverviewPage from './AdminOverviewPage.jsx'

describe('AdminOverviewPage', () => {
  afterEach(() => cleanup())

  it('renders platform KPIs and admin navigation links', () => {
    render(<MemoryRouter><LearningProvider><AdminOverviewPage /></LearningProvider></MemoryRouter>)
    expect(screen.getByRole('heading', { name: 'Admin overview' })).toBeInTheDocument()
    expect(screen.getByRole('region', { name: 'Platform KPIs' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /user management/i })).toHaveAttribute('href', '/admin/users')
  })
})

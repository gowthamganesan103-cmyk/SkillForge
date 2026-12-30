import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { LearningProvider } from '../../features/learning/LearningContext.jsx'
import CourseCatalogPage from './CourseCatalogPage.jsx'

function renderCatalog() {
  return render(
    <MemoryRouter>
      <LearningProvider>
        <CourseCatalogPage />
      </LearningProvider>
    </MemoryRouter>,
  )
}

describe('CourseCatalogPage', () => {
  beforeEach(() => localStorage.clear())
  afterEach(() => cleanup())

  it('filters by price and search, and enrolls into a course', async () => {
    const user = userEvent.setup()
    renderCatalog()

    await user.selectOptions(screen.getByLabelText('Price'), 'Free')
    expect(screen.getByText(/showing 1 of/i)).toBeInTheDocument()

    await user.selectOptions(screen.getByLabelText('Price'), 'All')
    await user.type(screen.getByLabelText('Search courses'), 'SQL')
    await user.click(screen.getByRole('button', { name: 'Enroll now' }))
    expect(screen.getByRole('link', { name: /continue/i })).toHaveAttribute('href', '/learn/sql-analytics-foundations')
  })

  it('shows empty state and clears filters cleanly', async () => {
    const user = userEvent.setup()
    renderCatalog()

    await user.type(screen.getByLabelText('Search courses'), 'xyznonexistent')
    expect(screen.getByText('No courses match your filters')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Clear filters' }))
    expect(screen.getByText(/showing 5 of 5 courses/i)).toBeInTheDocument()
  })
})

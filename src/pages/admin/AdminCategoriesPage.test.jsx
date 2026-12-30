import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { LearningProvider } from '../../features/learning/LearningContext.jsx'
import AdminCategoriesPage from './AdminCategoriesPage.jsx'

describe('AdminCategoriesPage', () => {
  beforeEach(() => localStorage.clear())
  afterEach(() => cleanup())

  it('adds a validated category and deletes it', async () => {
    const user = userEvent.setup()
    render(<MemoryRouter><LearningProvider><AdminCategoriesPage /></LearningProvider></MemoryRouter>)

    await user.type(screen.getByLabelText('Category name'), 'Cloud Ops')
    await user.click(screen.getByRole('button', { name: /add category/i }))
    expect(screen.getByText('Cloud Ops')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Delete Cloud Ops' }))
    expect(screen.queryByText('Cloud Ops')).not.toBeInTheDocument()
  })
})

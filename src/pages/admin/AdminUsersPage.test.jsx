import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { LearningProvider } from '../../features/learning/LearningContext.jsx'
import AdminUsersPage from './AdminUsersPage.jsx'

describe('AdminUsersPage', () => {
  beforeEach(() => localStorage.clear())
  afterEach(() => cleanup())

  it('filters by role and suspends an active user', async () => {
    const user = userEvent.setup()
    render(<MemoryRouter><LearningProvider><AdminUsersPage /></LearningProvider></MemoryRouter>)

    await user.selectOptions(screen.getByLabelText('Role'), 'instructor')
    expect(screen.getByText('Maya Chen')).toBeInTheDocument()
    expect(screen.queryByText('Priya Nair')).not.toBeInTheDocument()

    await user.click(screen.getAllByRole('button', { name: 'Suspend' })[0])
    expect(screen.getByText('Suspended')).toBeInTheDocument()
  })
})

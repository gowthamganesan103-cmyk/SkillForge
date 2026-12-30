import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { LearningProvider } from '../../features/learning/LearningContext.jsx'
import NotificationsPage from './NotificationsPage.jsx'

describe('NotificationsPage', () => {
  beforeEach(() => localStorage.clear())
  afterEach(() => cleanup())

  it('marks all notifications read and filters unread cleanly', async () => {
    const user = userEvent.setup()
    render(<LearningProvider><NotificationsPage /></LearningProvider>)

    await user.click(screen.getByRole('button', { name: /mark all read/i }))
    await user.click(screen.getByRole('tab', { name: /unread/i }))
    expect(screen.getByText('All caught up')).toBeInTheDocument()
  })
})

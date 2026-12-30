import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { LearningProvider } from '../../features/learning/LearningContext.jsx'
import SettingsPage from './SettingsPage.jsx'

describe('SettingsPage', () => {
  beforeEach(() => localStorage.clear())
  afterEach(() => cleanup())

  it('toggles preferences and validates password updates', async () => {
    const user = userEvent.setup()
    render(<LearningProvider><SettingsPage /></LearningProvider>)

    const digest = screen.getByLabelText('Weekly learning digest')
    expect(digest).not.toBeChecked()
    await user.click(digest)
    expect(digest).toBeChecked()

    await user.type(screen.getByLabelText('New password'), 'samplepass123')
    await user.type(screen.getByLabelText('Confirm new password'), 'samplepass123')
    await user.click(screen.getByRole('button', { name: 'Update password' }))
    expect(screen.getByRole('status')).toHaveTextContent(/demo password validation passed/i)
  })
})

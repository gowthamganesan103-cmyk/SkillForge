import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, describe, expect, it } from 'vitest'
import { ForgotPasswordPage, ResetPasswordPage } from './PasswordRecoveryPages.jsx'

describe('Password recovery pages', () => {
  afterEach(() => cleanup())
  it('validates email on ForgotPasswordPage and displays demo reset link', async () => {
    const user = userEvent.setup()
    render(<MemoryRouter><ForgotPasswordPage /></MemoryRouter>)

    await user.click(screen.getByRole('button', { name: /send reset link/i }))
    expect(screen.getByRole('alert')).toHaveTextContent('Enter a valid email address.')

    await user.type(screen.getByLabelText('Email address'), 'alex@example.com')
    await user.click(screen.getByRole('button', { name: /send reset link/i }))
    expect(screen.getByRole('status')).toHaveTextContent('alex@example.com')
  })

  it('validates matching passwords on ResetPasswordPage', async () => {
    const user = userEvent.setup()
    render(<MemoryRouter><ResetPasswordPage /></MemoryRouter>)

    await user.type(screen.getByLabelText('New password'), 'samplepass123')
    await user.type(screen.getByLabelText('Confirm new password'), 'mismatch')
    await user.click(screen.getByRole('button', { name: /update password/i }))
    expect(screen.getByText('Passwords do not match.')).toHaveAttribute('role', 'alert')

    await user.clear(screen.getByLabelText('Confirm new password'))
    await user.type(screen.getByLabelText('Confirm new password'), 'samplepass123')
    await user.click(screen.getByRole('button', { name: /update password/i }))
    expect(screen.getByRole('status')).toHaveTextContent(/demo password updated/i)
  })
})

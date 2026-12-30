import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import ContactPage from './ContactPage.jsx'

describe('ContactPage', () => {
  it('validates fields and shows demo confirmation on valid submission', async () => {
    const user = userEvent.setup()
    render(<ContactPage />)

    await user.click(screen.getByRole('button', { name: 'Send message' }))
    expect(screen.getByText('Enter your name.')).toHaveAttribute('role', 'alert')

    await user.type(screen.getByLabelText('Full name'), 'Alex Morgan')
    await user.type(screen.getByLabelText('Email address'), 'alex@example.com')
    await user.type(screen.getByLabelText('Subject'), 'Course question')
    await user.type(screen.getByLabelText('Message'), 'Can you share more about the React track?')
    await user.click(screen.getByRole('button', { name: 'Send message' }))

    expect(screen.getByRole('status')).toHaveTextContent(/demo only/i)
  })
})

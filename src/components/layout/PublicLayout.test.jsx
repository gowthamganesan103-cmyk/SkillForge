import { cleanup, render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, describe, expect, it } from 'vitest'
import { AuthProvider } from '../../features/auth/AuthContext.jsx'
import PublicLayout from './PublicLayout.jsx'

describe('PublicLayout', () => {
  afterEach(() => cleanup())

  it('renders public nav, skip link, and legal/support footer links', () => {
    render(
      <MemoryRouter>
        <AuthProvider>
          <PublicLayout theme="light" onToggleTheme={() => {}} />
        </AuthProvider>
      </MemoryRouter>,
    )

    expect(screen.getByRole('link', { name: 'Skip to main content' })).toHaveAttribute('href', '#main-content')
    const footerNav = screen.getByRole('navigation', { name: 'Footer navigation' })
    expect(within(footerNav).getByRole('link', { name: 'Privacy' })).toHaveAttribute('href', '/privacy')
    expect(within(footerNav).getByRole('link', { name: 'Terms' })).toHaveAttribute('href', '/terms')
    expect(within(footerNav).getByRole('link', { name: 'Help Center' })).toHaveAttribute('href', '/help')
  })
})

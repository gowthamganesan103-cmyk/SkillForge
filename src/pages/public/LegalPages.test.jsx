import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { PrivacyPage, TermsPage } from './LegalPages.jsx'

describe('Legal pages', () => {
  it('renders PrivacyPolicy and Terms & Conditions clearly', () => {
    render(
      <MemoryRouter>
        <PrivacyPage />
        <TermsPage />
      </MemoryRouter>,
    )
    expect(screen.getByRole('heading', { name: 'Privacy Policy' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /terms & conditions/i })).toBeInTheDocument()
    expect(screen.getAllByText(/local browser storage|sample data/i).length).toBeGreaterThan(0)
  })
})

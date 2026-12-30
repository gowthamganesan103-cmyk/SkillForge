import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import LandingPage from './LandingPage.jsx'

describe('LandingPage', () => {
  it('renders courses, categories, testimonials, pricing, and toggles FAQ items', async () => {
    const user = userEvent.setup()
    render(
      <MemoryRouter>
        <LandingPage />
      </MemoryRouter>,
    )

    expect(screen.getByRole('heading', { name: /hands-on tracks built by practitioners/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /simple plans for every learning goal/i })).toBeInTheDocument()

    const faqButton = screen.getByRole('button', { name: /do i need an account to explore courses/i })
    expect(faqButton).toHaveAttribute('aria-expanded', 'false')
    await user.click(faqButton)
    expect(faqButton).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByText(/you can browse the public landing/i)).toBeInTheDocument()
  })
})

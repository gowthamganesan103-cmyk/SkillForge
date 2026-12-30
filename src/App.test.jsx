import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { MemoryRouter } from 'react-router-dom'
import App from './App.jsx'

function renderApp(path = '/dashboard', authenticated = false) {
  if (authenticated) {
    localStorage.setItem('skillforge-demo-email', 'alex@example.com')
    localStorage.setItem('skillforge-demo-name', 'Alex Morgan')
  }
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  )
}

describe('SkillForge app shell', () => {
  beforeEach(() => localStorage.clear())
  afterEach(() => cleanup())

  it('renders the learning dashboard and sample-data notice', () => {
    renderApp('/dashboard', true)

    expect(screen.getByRole('heading', { name: /good morning, alex/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Continue learning' })).toBeInTheDocument()
    expect(screen.getByText(/demo dashboard · sample learning data/i)).toBeInTheDocument()
    expect(screen.getAllByRole('progressbar')).toHaveLength(3)
  })

  it('renders public pages and navigates between them and the student dashboard', async () => {
    const user = userEvent.setup()
    renderApp('/')

    expect(screen.getByRole('heading', { name: /build skills that move your career forward/i })).toBeInTheDocument()
    await user.click(screen.getByRole('link', { name: 'About', exact: true }))
    expect(screen.getByRole('heading', { name: /career growth begins with the skills you build/i })).toBeInTheDocument()

    await user.click(screen.getByRole('link', { name: 'Features', exact: true }))
    expect(screen.getByRole('heading', { name: /tools for a more intentional learning journey/i })).toBeInTheDocument()

    await user.click(screen.getByRole('link', { name: 'Student demo' }))
    expect(screen.getByRole('heading', { name: 'Welcome back' })).toBeInTheDocument()
    await user.type(screen.getByRole('textbox', { name: 'Email address' }), 'alex@example.com')
    await user.type(screen.getByLabelText('Password'), 'samplepass123')
    await user.click(screen.getByRole('button', { name: /sign in to demo/i }))
    expect(screen.getByRole('heading', { name: /good morning, alex/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Continue learning' })).toBeInTheDocument()
    expect(screen.getByText(/demo dashboard · sample learning data/i)).toBeInTheDocument()
    expect(screen.getAllByRole('progressbar')).toHaveLength(3)
  })

  it('provides a course placeholder and returns to the student overview', async () => {
    const user = userEvent.setup()
    renderApp('/courses', true)

    expect(screen.getByRole('heading', { name: 'Explore courses' })).toBeInTheDocument()
    expect(screen.getByText(/course discovery is coming soon/i)).toBeInTheDocument()
    await user.click(screen.getByRole('link', { name: /back to overview/i }))
    expect(screen.getByRole('heading', { name: /good morning, alex/i })).toBeInTheDocument()
  })

  it('validates demo login fields accessibly', async () => {
    const user = userEvent.setup()
    renderApp('/login')

    await user.click(screen.getByRole('button', { name: /sign in to demo/i }))

    expect(screen.getByText('Enter an email address.')).toHaveAttribute('role', 'alert')
    expect(screen.getByText('Enter a demo password with at least 8 characters.')).toHaveAttribute('role', 'alert')
    expect(screen.getByRole('textbox', { name: 'Email address' })).toHaveAttribute('aria-invalid', 'true')
    expect(screen.getByLabelText('Password')).toHaveAttribute('aria-invalid', 'true')
    expect(localStorage.getItem('skillforge-demo-email')).toBeNull()
  })

  it('rejects invalid registration details without creating a demo profile', async () => {
    const user = userEvent.setup()
    renderApp('/register')

    await user.type(screen.getByRole('textbox', { name: 'Name' }), 'J')
    await user.type(screen.getByRole('textbox', { name: 'Email address' }), 'not-an-email')
    await user.type(screen.getByLabelText('Password', { exact: true }), 'short')
    await user.type(screen.getByLabelText('Confirm password'), 'different')
    await user.click(screen.getByRole('button', { name: /create demo account/i }))

    expect(screen.getByText('Enter your name.')).toHaveAttribute('role', 'alert')
    expect(screen.getByText('Enter a valid email address.')).toHaveAttribute('role', 'alert')
    expect(screen.getByText('Choose a password with at least 8 characters.')).toHaveAttribute('role', 'alert')
    expect(screen.getByText('Passwords do not match.')).toHaveAttribute('role', 'alert')
    expect(screen.getByRole('textbox', { name: 'Email address' })).toHaveAttribute('aria-invalid', 'true')
    expect(localStorage.getItem('skillforge-demo-email')).toBeNull()
  })

  it('creates a local demo profile and logs out cleanly', async () => {
    const user = userEvent.setup()
    renderApp('/register')

    await user.type(screen.getByRole('textbox', { name: 'Name' }), 'Jordan Lee')
    await user.type(screen.getByRole('textbox', { name: 'Email address' }), 'jordan@example.com')
    await user.type(screen.getByLabelText('Password'), 'samplepass123')
    await user.type(screen.getByLabelText('Confirm password'), 'samplepass123')
    await user.click(screen.getByRole('button', { name: /create demo account/i }))

    expect(screen.getByRole('heading', { name: /good morning, jordan/i })).toBeInTheDocument()
    expect(localStorage.getItem('skillforge-demo-email')).toBe('jordan@example.com')
    await user.click(screen.getByRole('button', { name: 'Log out of demo account' }))
    expect(screen.getByRole('heading', { name: 'Welcome back' })).toBeInTheDocument()
    expect(localStorage.getItem('skillforge-demo-email')).toBeNull()
  })

  it('persists the selected color theme', async () => {
    const user = userEvent.setup()
    renderApp('/dashboard', true)

    await user.click(screen.getByRole('button', { name: 'Switch to dark mode' }))

    expect(screen.getByRole('button', { name: 'Switch to light mode' })).toBeInTheDocument()
    expect(document.querySelector('.app-shell')).toHaveClass('theme-dark')
    expect(localStorage.getItem('skillforge-theme')).toBe('dark')
  })
})

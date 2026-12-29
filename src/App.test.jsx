import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { MemoryRouter } from 'react-router-dom'
import App from './App.jsx'

function renderApp(path = '/dashboard') {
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
    renderApp()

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

    await user.click(screen.getAllByRole('link', { name: 'Student demo' })[0])
    expect(screen.getByRole('heading', { name: /good morning, alex/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Continue learning' })).toBeInTheDocument()
    expect(screen.getByText(/demo dashboard · sample learning data/i)).toBeInTheDocument()
    expect(screen.getAllByRole('progressbar')).toHaveLength(3)
  })

  it('provides a course placeholder and returns to the student overview', async () => {
    const user = userEvent.setup()
    renderApp('/courses')

    expect(screen.getByRole('heading', { name: 'Explore courses' })).toBeInTheDocument()
    expect(screen.getByText(/course discovery is coming soon/i)).toBeInTheDocument()
    await user.click(screen.getByRole('link', { name: /back to overview/i }))
    expect(screen.getByRole('heading', { name: /good morning, alex/i })).toBeInTheDocument()
  })

  it('persists the selected color theme', async () => {
    const user = userEvent.setup()
    renderApp('/dashboard')

    await user.click(screen.getByRole('button', { name: 'Switch to dark mode' }))

    expect(screen.getByRole('button', { name: 'Switch to light mode' })).toBeInTheDocument()
    expect(document.querySelector('.app-shell')).toHaveClass('theme-dark')
    expect(localStorage.getItem('skillforge-theme')).toBe('dark')
  })
})

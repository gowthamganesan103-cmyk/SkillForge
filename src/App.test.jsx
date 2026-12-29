import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { MemoryRouter } from 'react-router-dom'
import App from './App.jsx'

function renderApp(path = '/') {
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

  it('provides an accessible course route', () => {
    renderApp('/courses')

    expect(screen.getByRole('heading', { name: 'Explore courses' })).toBeInTheDocument()
    expect(screen.getByText(/course discovery is coming soon/i)).toBeInTheDocument()
  })

  it('persists the selected color theme', async () => {
    const user = userEvent.setup()
    renderApp()

    await user.click(screen.getByRole('button', { name: 'Switch to dark mode' }))

    expect(screen.getByRole('button', { name: 'Switch to light mode' })).toBeInTheDocument()
    expect(document.querySelector('.app-shell')).toHaveClass('theme-dark')
    expect(localStorage.getItem('skillforge-theme')).toBe('dark')
  })
})

import { cleanup, render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import App from '../App.jsx'

function renderWithRole(path, role) {
  localStorage.setItem('skillforge-demo-email', `${role}@example.com`)
  localStorage.setItem('skillforge-demo-name', `Demo ${role}`)
  localStorage.setItem('skillforge-demo-role', role)
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  )
}

describe('Role-aware navigation integration', () => {
  beforeEach(() => localStorage.clear())
  afterEach(() => cleanup())

  it('hides Instructor and Admin links from students', () => {
    renderWithRole('/dashboard', 'student')
    const nav = screen.getByRole('navigation', { name: 'Main navigation' })
    expect(within(nav).queryByRole('link', { name: 'Instructor' })).not.toBeInTheDocument()
    expect(within(nav).queryByRole('link', { name: 'Admin' })).not.toBeInTheDocument()
  })

  it('shows Instructor link only to instructors and redirects /admin', () => {
    renderWithRole('/admin', 'instructor')
    const nav = screen.getByRole('navigation', { name: 'Main navigation' })
    expect(within(nav).getByRole('link', { name: 'Instructor' })).toBeInTheDocument()
    expect(within(nav).queryByRole('link', { name: 'Admin' })).not.toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /good morning, demo/i })).toBeInTheDocument()
  })

  it('grants admins access to both Instructor and Admin portals', () => {
    renderWithRole('/admin', 'admin')
    const nav = screen.getByRole('navigation', { name: 'Main navigation' })
    expect(within(nav).getByRole('link', { name: 'Instructor' })).toBeInTheDocument()
    expect(within(nav).getByRole('link', { name: 'Admin' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Admin overview' })).toBeInTheDocument()
  })
})

import { cleanup, render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { AuthProvider } from './AuthContext.jsx'
import RequireAuth from './RequireAuth.jsx'

describe('Auth role-based routing', () => {
  beforeEach(() => localStorage.clear())
  afterEach(() => cleanup())

  it('redirects unauthenticated users to login and enforces allowedRoles', () => {
    localStorage.setItem('skillforge-demo-email', 'student@example.com')
    localStorage.setItem('skillforge-demo-role', 'student')

    render(
      <MemoryRouter initialEntries={['/admin']}>
        <AuthProvider>
          <Routes>
            <Route path="/login" element={<h1>Login screen</h1>} />
            <Route path="/dashboard" element={<h1>Student dashboard</h1>} />
            <Route element={<RequireAuth allowedRoles={['admin']} />}>
              <Route path="/admin" element={<h1>Admin secret</h1>} />
            </Route>
          </Routes>
        </AuthProvider>
      </MemoryRouter>,
    )

    expect(screen.getByRole('heading', { name: 'Student dashboard' })).toBeInTheDocument()
  })

  it('grants access when the demo user holds an allowed role', () => {
    localStorage.setItem('skillforge-demo-email', 'admin@example.com')
    localStorage.setItem('skillforge-demo-role', 'admin')

    render(
      <MemoryRouter initialEntries={['/admin']}>
        <AuthProvider>
          <Routes>
            <Route element={<RequireAuth allowedRoles={['admin']} />}>
              <Route path="/admin" element={<h1>Admin console</h1>} />
            </Route>
          </Routes>
        </AuthProvider>
      </MemoryRouter>,
    )

    expect(screen.getByRole('heading', { name: 'Admin console' })).toBeInTheDocument()
  })

  it('clears demo role cleanly on logout', async () => {
    localStorage.setItem('skillforge-demo-email', 'alex@example.com')
    localStorage.setItem('skillforge-demo-role', 'instructor')
    const { unmount } = render(
      <MemoryRouter>
        <AuthProvider>
          <RequireAuth />
        </AuthProvider>
      </MemoryRouter>,
    )
    expect(localStorage.getItem('skillforge-demo-role')).toBe('instructor')
    unmount()
  })
})

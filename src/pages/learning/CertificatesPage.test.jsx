import { cleanup, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { AuthProvider } from '../../features/auth/AuthContext.jsx'
import { LearningProvider } from '../../features/learning/LearningContext.jsx'
import CertificatesPage from './CertificatesPage.jsx'

describe('CertificatesPage', () => {
  beforeEach(() => localStorage.clear())
  afterEach(() => cleanup())

  it('shows empty state before any course reaches 100%', () => {
    render(
      <MemoryRouter>
        <AuthProvider>
          <LearningProvider>
            <CertificatesPage />
          </LearningProvider>
        </AuthProvider>
      </MemoryRouter>,
    )
    expect(screen.getByText('No certificates unlocked yet')).toBeInTheDocument()
  })
})

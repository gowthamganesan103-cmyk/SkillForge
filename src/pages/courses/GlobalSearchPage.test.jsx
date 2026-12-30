import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, describe, expect, it } from 'vitest'
import { LearningProvider } from '../../features/learning/LearningContext.jsx'
import GlobalSearchPage from './GlobalSearchPage.jsx'

describe('GlobalSearchPage', () => {
  afterEach(() => cleanup())

  it('finds matching courses and lessons across the platform', async () => {
    const user = userEvent.setup()
    render(<MemoryRouter><LearningProvider><GlobalSearchPage /></LearningProvider></MemoryRouter>)

    await user.type(screen.getByLabelText('Search SkillForge'), 'dark mode')
    expect(screen.getByText(/lessons \(/i)).toBeInTheDocument()
    expect(screen.getByText(/discussions \(/i)).toBeInTheDocument()
  })
})

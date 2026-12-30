import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { LearningProvider } from '../../features/learning/LearningContext.jsx'
import CoursePlayerPage from './CoursePlayerPage.jsx'

describe('CoursePlayerPage', () => {
  beforeEach(() => localStorage.clear())
  afterEach(() => cleanup())

  it('switches lessons, toggles completion, and saves notes', async () => {
    const user = userEvent.setup()
    render(
      <MemoryRouter initialEntries={['/learn/ui-design-fundamentals']}>
        <LearningProvider>
          <Routes>
            <Route path="/learn/:courseId" element={<CoursePlayerPage />} />
          </Routes>
        </LearningProvider>
      </MemoryRouter>,
    )

    await user.click(screen.getByRole('button', { name: /responsive component spacing/i }))
    await user.click(screen.getByRole('button', { name: 'Mark complete' }))
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '100')

    await user.click(screen.getByRole('button', { name: 'Save notes' }))
    expect(screen.getByRole('status')).toHaveTextContent('Notes saved locally.')
  })
})

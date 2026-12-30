import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { LearningProvider } from '../../features/learning/LearningContext.jsx'
import QuizPage from './QuizPage.jsx'

describe('QuizPage', () => {
  beforeEach(() => localStorage.clear())
  afterEach(() => cleanup())

  it('scores quiz answers and submits an assignment', async () => {
    const user = userEvent.setup()
    render(
      <MemoryRouter initialEntries={['/learn/ui-design-fundamentals/quiz']}>
        <LearningProvider>
          <Routes>
            <Route path="/learn/:courseId/quiz" element={<QuizPage />} />
          </Routes>
        </LearningProvider>
      </MemoryRouter>,
    )

    await user.click(screen.getByLabelText('Scale and contrast differences'))
    await user.click(screen.getByLabelText('4.5:1'))
    await user.click(screen.getByLabelText('They make theming like dark mode maintainable'))
    await user.click(screen.getByRole('button', { name: 'Submit quiz' }))
    expect(screen.getByRole('status')).toHaveTextContent('3 / 3 (100%)')

    await user.type(screen.getByLabelText('Your submission'), 'Updated card layout with WCAG AA contrast.')
    await user.click(screen.getByRole('button', { name: 'Submit assignment' }))
    expect(screen.getByText(/assignment submitted/i)).toBeInTheDocument()
  })
})

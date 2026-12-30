import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { LearningProvider } from '../../features/learning/LearningContext.jsx'
import CourseEditorPage from './CourseEditorPage.jsx'

describe('CourseEditorPage', () => {
  beforeEach(() => localStorage.clear())
  afterEach(() => cleanup())

  it('validates course fields and creates a new course', async () => {
    const user = userEvent.setup()
    render(
      <MemoryRouter initialEntries={['/instructor/courses/new']}>
        <LearningProvider>
          <Routes>
            <Route path="/instructor/courses/new" element={<CourseEditorPage />} />
            <Route path="/instructor/courses" element={<h1>Manage courses target</h1>} />
          </Routes>
        </LearningProvider>
      </MemoryRouter>,
    )

    await user.click(screen.getByRole('button', { name: 'Create course' }))
    expect(screen.getByText(/enter a course title/i)).toHaveAttribute('role', 'alert')

    await user.type(screen.getByLabelText('Course title'), 'TypeScript Essentials')
    await user.type(screen.getByLabelText('Subtitle'), 'Write safer, scalable web apps with TypeScript.')
    await user.click(screen.getByRole('button', { name: 'Create course' }))
    expect(screen.getByRole('heading', { name: 'Manage courses target' })).toBeInTheDocument()
  })
})

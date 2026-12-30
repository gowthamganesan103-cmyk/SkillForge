import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { beforeEach, describe, expect, it } from 'vitest'
import { LearningProvider } from '../../features/learning/LearningContext.jsx'
import CourseDetailsPage from './CourseDetailsPage.jsx'

describe('CourseDetailsPage', () => {
  beforeEach(() => localStorage.clear())

  it('shows syllabus, enrolls, and submits a student review', async () => {
    const user = userEvent.setup()
    render(
      <MemoryRouter initialEntries={['/courses/sql-analytics-foundations']}>
        <LearningProvider>
          <Routes>
            <Route path="/courses/:courseId" element={<CourseDetailsPage />} />
          </Routes>
        </LearningProvider>
      </MemoryRouter>,
    )

    expect(screen.getByRole('heading', { name: 'SQL & Product Analytics' })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Enroll in course' }))
    expect(screen.getByRole('link', { name: /continue learning/i })).toBeInTheDocument()

    await user.type(screen.getByLabelText('Write a review'), 'Super practical SQL examples!')
    await user.click(screen.getByRole('button', { name: 'Submit review' }))
    expect(screen.getByText('Super practical SQL examples!')).toBeInTheDocument()
  })
})

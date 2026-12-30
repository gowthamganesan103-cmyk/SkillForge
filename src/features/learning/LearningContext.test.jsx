import { act, renderHook } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import { LearningProvider } from './LearningContext.jsx'
import { useLearning } from './useLearning.js'

const wrapper = ({ children }) => <LearningProvider>{children}</LearningProvider>

describe('LearningContext state management', () => {
  beforeEach(() => localStorage.clear())

  it('enrolls in a course and updates lesson progress accurately', () => {
    const { result } = renderHook(() => useLearning(), { wrapper })

    expect(result.current.getProgress('ui-design-fundamentals')).toBe(75)
    act(() => result.current.toggleLessonComplete('ui-design-fundamentals', 'l4'))
    expect(result.current.getProgress('ui-design-fundamentals')).toBe(100)

    act(() => result.current.enrollInCourse('sql-analytics-foundations'))
    expect(result.current.enrollments['sql-analytics-foundations']).toBeDefined()
    expect(result.current.getProgress('sql-analytics-foundations')).toBe(0)
  })

  it('toggles wishlist, bookmarks, and marks notifications read', () => {
    const { result } = renderHook(() => useLearning(), { wrapper })

    act(() => result.current.toggleWishlist('modern-react-from-scratch'))
    expect(result.current.wishlist).toContain('modern-react-from-scratch')

    act(() => result.current.toggleBookmark('ui-design-fundamentals'))
    expect(result.current.bookmarks).not.toContain('ui-design-fundamentals')

    act(() => result.current.markAllNotificationsRead())
    expect(result.current.notifications.every((n) => n.read)).toBe(true)
  })

  it('records quiz results, notes, discussions, and admin course status updates', () => {
    const { result } = renderHook(() => useLearning(), { wrapper })

    act(() => {
      result.current.saveLessonNote('l2', 'Remember modular scale 1.25.')
      result.current.recordQuizResult('ui-design-fundamentals', 3, 3)
      result.current.updateCourseStatus('ai-workflows-for-builders', 'Published', 'Admin')
    })

    expect(result.current.lessonNotes.l2).toBe('Remember modular scale 1.25.')
    expect(result.current.quizResults['ui-design-fundamentals'].percentage).toBe(100)
    expect(result.current.courses.find((c) => c.id === 'ai-workflows-for-builders').status).toBe('Published')
  })
})

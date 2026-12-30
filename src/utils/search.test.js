import { describe, expect, it } from 'vitest'
import { filterCourses, searchPlatform } from './search.js'

const sampleCourses = [
  { id: 'c1', title: 'React Testing', subtitle: 'Vitest', category: 'Development', level: 'Intermediate', price: 79, rating: 4.9, students: 500, instructor: 'Jordan', updatedAt: '2026-12-20', lessons: [{ id: 'l1', title: 'Mocking hooks', summary: 'Isolate state' }] },
  { id: 'c2', title: 'UI Basics', subtitle: 'Grids', category: 'Design', level: 'Beginner', price: 0, rating: 4.7, students: 1200, instructor: 'Maya', updatedAt: '2026-12-10', lessons: [{ id: 'l2', title: 'Color contrast', summary: 'WCAG AA' }] },
]

describe('search and filter utilities', () => {
  it('filters and sorts courses accurately', () => {
    expect(filterCourses(sampleCourses, { price: 'Free' }).map((c) => c.id)).toEqual(['c2'])
    expect(filterCourses(sampleCourses, { sortBy: 'rating' }).map((c) => c.id)).toEqual(['c1', 'c2'])
    expect(filterCourses(sampleCourses, { search: 'react' }).map((c) => c.id)).toEqual(['c1'])
  })

  it('searches across courses, lessons, discussions, and help articles', () => {
    const result = searchPlatform('wcag', {
      courses: sampleCourses,
      discussions: [{ id: 'd1', title: 'WCAG tips', category: 'Design', author: 'Maya' }],
      helpArticles: [{ id: 'h1', title: 'Getting started', category: 'Account', summary: 'Basics' }],
    })
    expect(result.lessons).toHaveLength(1)
    expect(result.discussions).toHaveLength(1)
    expect(result.helpArticles).toHaveLength(0)
  })
})

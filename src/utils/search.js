export function filterCourses(courses, { search = '', category = 'All', level = 'All', price = 'All', sortBy = 'popular' } = {}) {
  const query = search.trim().toLowerCase()
  const filtered = courses.filter((course) => {
    const matchesQuery =
      !query ||
      `${course.title} ${course.subtitle} ${course.instructor} ${course.category}`.toLowerCase().includes(query)
    const matchesCategory = category === 'All' || course.category === category
    const matchesLevel = level === 'All' || course.level === level
    const matchesPrice =
      price === 'All' || (price === 'Free' ? course.price === 0 : course.price > 0)
    return matchesQuery && matchesCategory && matchesLevel && matchesPrice
  })

  return [...filtered].sort((a, b) => {
    if (sortBy === 'rating') return (b.rating || 0) - (a.rating || 0)
    if (sortBy === 'price-low') return (a.price || 0) - (b.price || 0)
    if (sortBy === 'price-high') return (b.price || 0) - (a.price || 0)
    if (sortBy === 'newest') return String(b.updatedAt || '').localeCompare(String(a.updatedAt || ''))
    return (b.students || 0) - (a.students || 0)
  })
}

export function searchPlatform(query, { courses = [], discussions = [], helpArticles = [] }) {
  const normalized = String(query || '').trim().toLowerCase()
  if (!normalized) {
    return { courses: [], lessons: [], discussions: [], helpArticles: [] }
  }

  const matchedCourses = courses.filter((course) =>
    `${course.title} ${course.subtitle} ${course.instructor} ${course.category}`.toLowerCase().includes(normalized),
  )

  const matchedLessons = courses.flatMap((course) =>
    (course.lessons || [])
      .filter((lesson) => `${lesson.title} ${lesson.summary}`.toLowerCase().includes(normalized))
      .map((lesson) => ({ ...lesson, courseId: course.id, courseTitle: course.title })),
  )

  const matchedDiscussions = discussions.filter((thread) =>
    `${thread.title} ${thread.category} ${thread.author}`.toLowerCase().includes(normalized),
  )

  const matchedHelp = helpArticles.filter((article) =>
    `${article.title} ${article.category} ${article.summary}`.toLowerCase().includes(normalized),
  )

  return {
    courses: matchedCourses,
    lessons: matchedLessons,
    discussions: matchedDiscussions,
    helpArticles: matchedHelp,
  }
}

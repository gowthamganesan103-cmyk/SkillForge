import { useState } from 'react'
import { ArrowLeft, ArrowRight, Bookmark, BookOpen, Heart, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge, Button, EmptyState, Input, Select } from '../../components/ui/index.jsx'
import { useLearning } from '../../features/learning/useLearning.js'
import { formatCompactNumber, formatDuration, formatPrice } from '../../utils/formatters.js'
import { filterCourses } from '../../utils/search.js'
import '../../styles/app-pages.css'

function CourseCatalogPage() {
  const { courses, categories, enrollments, wishlist, bookmarks, enrollInCourse, toggleWishlist, toggleBookmark, getProgress } = useLearning()
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [level, setLevel] = useState('All')
  const [price, setPrice] = useState('All')
  const [sortBy, setSortBy] = useState('popular')

  const publishedCourses = courses.filter((course) => course.status === 'Published')
  const filtered = filterCourses(publishedCourses, { search, category, level, price, sortBy })

  function clearFilters() {
    setSearch('')
    setCategory('All')
    setLevel('All')
    setPrice('All')
    setSortBy('popular')
  }

  return (
    <main className="sf-page">
      <header className="sf-page-header">
        <div>
          <span className="sf-kicker">SKILLFORGE LIBRARY</span>
          <h1>Explore courses</h1>
          <p>Browse practical tracks across design, engineering, analytics, and career growth.</p>
        </div>
        <div className="sf-row-actions">
          <Link className="text-link" to="/wishlist">Wishlist ({wishlist.length})</Link>
          <Link className="text-link" to="/dashboard"><ArrowLeft size={14} aria-hidden="true" /> Back to overview</Link>
        </div>
      </header>

      <section className="sf-toolbar" aria-label="Course filters">
        <Input label="Search courses" type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Title, topic, or instructor" />
        <Select
          label="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          options={[{ value: 'All', label: 'All categories' }, ...categories.map((c) => ({ value: c.name, label: c.name }))]}
        />
        <Select
          label="Level"
          value={level}
          onChange={(e) => setLevel(e.target.value)}
          options={[
            { value: 'All', label: 'All levels' },
            { value: 'Beginner', label: 'Beginner' },
            { value: 'Intermediate', label: 'Intermediate' },
            { value: 'Advanced', label: 'Advanced' },
          ]}
        />
        <Select
          label="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          options={[
            { value: 'All', label: 'All prices' },
            { value: 'Free', label: 'Free' },
            { value: 'Paid', label: 'Paid' },
          ]}
        />
        <Select
          label="Sort by"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          options={[
            { value: 'popular', label: 'Most popular' },
            { value: 'rating', label: 'Highest rated' },
            { value: 'newest', label: 'Newest' },
            { value: 'price-low', label: 'Price: Low to High' },
            { value: 'price-high', label: 'Price: High to Low' },
          ]}
        />
      </section>

      <p aria-live="polite" style={{ margin: 0, color: 'var(--muted)', fontSize: '0.875rem' }} role="status">
        Showing {filtered.length} of {publishedCourses.length} courses
      </p>

      {filtered.length > 0 ? (
        <div className="sf-grid-auto">
          {filtered.map((course) => {
            const isEnrolled = Boolean(enrollments[course.id])
            const isWishlisted = wishlist.includes(course.id)
            const isBookmarked = bookmarks.includes(course.id)
            const progress = getProgress(course.id)
            return (
              <article className="sf-card" key={course.id}>
                <div className="sf-row-actions" style={{ justifyContent: 'space-between' }}>
                  <Badge variant="primary">{course.category}</Badge>
                  <div className="sf-row-actions">
                    <button
                      type="button"
                      className="icon-button"
                      aria-label={`${isWishlisted ? 'Remove' : 'Add'} ${course.title} ${isWishlisted ? 'from' : 'to'} wishlist`}
                      aria-pressed={isWishlisted}
                      onClick={() => toggleWishlist(course.id)}
                    >
                      <Heart size={15} fill={isWishlisted ? 'currentColor' : 'none'} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      className="icon-button"
                      aria-label={`${isBookmarked ? 'Remove bookmark for' : 'Bookmark'} ${course.title}`}
                      aria-pressed={isBookmarked}
                      onClick={() => toggleBookmark(course.id)}
                    >
                      <Bookmark size={15} fill={isBookmarked ? 'currentColor' : 'none'} aria-hidden="true" />
                    </button>
                  </div>
                </div>
                <h2><Link to={`/courses/${course.id}`} style={{ color: 'inherit', textDecoration: 'none' }}>{course.title}</Link></h2>
                <p>{course.subtitle}</p>
                <p style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>
                  {course.instructor} · {course.level} · {formatDuration(course.durationHours)}
                </p>
                <div className="sf-row-actions" style={{ justifyContent: 'space-between', fontSize: '0.85rem' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                    <Star size={14} aria-hidden="true" /> {course.rating} ({formatCompactNumber(course.students)})
                  </span>
                  <strong>{formatPrice(course.price)}</strong>
                </div>
                {isEnrolled && (
                  <div className="sf-progress-track" role="progressbar" aria-label={`${course.title} progress`} aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
                    <span className="sf-progress-fill" style={{ width: `${progress}%` }} />
                  </div>
                )}
                <div className="sf-row-actions" style={{ marginTop: 'auto' }}>
                  {isEnrolled ? (
                    <Link className="ds-button ds-button--primary ds-button--small" to={`/learn/${course.id}`}>
                      Continue <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                  ) : (
                    <Button size="small" onClick={() => enrollInCourse(course.id)}>Enroll now</Button>
                  )}
                  <Link className="ds-button ds-button--outline ds-button--small" to={`/courses/${course.id}`}>Details</Link>
                </div>
              </article>
            )
          })}
        </div>
      ) : (
        <EmptyState
          icon={BookOpen}
          title="No courses match your filters"
          description="Try broadening your search term or resetting the active filters."
          action={<Button variant="outline" size="small" onClick={clearFilters}>Clear filters</Button>}
        />
      )}
    </main>
  )
}

export default CourseCatalogPage

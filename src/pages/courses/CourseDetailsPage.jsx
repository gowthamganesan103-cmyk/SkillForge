import { useState } from 'react'
import { ArrowLeft, ArrowRight, Bookmark, Check, Heart, Star } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { Badge, Button, EmptyState, Textarea } from '../../components/ui/index.jsx'
import { useLearning } from '../../features/learning/useLearning.js'
import { formatDuration, formatPrice } from '../../utils/formatters.js'
import '../../styles/app-pages.css'

function CourseDetailsPage() {
  const { courseId } = useParams()
  const { courses, enrollments, wishlist, bookmarks, reviews, enrollInCourse, toggleWishlist, toggleBookmark, addReview, getProgress } = useLearning()
  const course = courses.find((item) => item.id === courseId)
  const [rating, setRating] = useState(5)
  const [comment, setComment] = useState('')
  const [reviewNotice, setReviewNotice] = useState('')

  if (!course) {
    return (
      <main className="sf-page">
        <EmptyState
          title="Course not found"
          description="We could not locate that course in the SkillForge catalog."
          action={<Link className="ds-button ds-button--outline ds-button--small" to="/courses">Back to catalog</Link>}
        />
      </main>
    )
  }

  const isEnrolled = Boolean(enrollments[course.id])
  const isWishlisted = wishlist.includes(course.id)
  const isBookmarked = bookmarks.includes(course.id)
  const progress = getProgress(course.id)
  const courseReviews = reviews.filter((r) => r.courseId === course.id)

  function handleReviewSubmit(event) {
    event.preventDefault()
    if (comment.trim().length < 5) {
      setReviewNotice('Please write at least 5 characters for your review.')
      return
    }
    addReview({ courseId: course.id, author: 'Alex Morgan', rating: Number(rating), comment: comment.trim() })
    setComment('')
    setReviewNotice('Review added to this demo session.')
  }

  return (
    <main className="sf-page">
      <Link className="text-link" to="/courses"><ArrowLeft size={14} aria-hidden="true" /> Back to catalog</Link>

      <header className="sf-card">
        <div className="sf-row-actions">
          <Badge variant="primary">{course.category}</Badge>
          <Badge variant="neutral">{course.level}</Badge>
          <Badge variant={course.status === 'Published' ? 'success' : 'warning'}>{course.status}</Badge>
        </div>
        <h1 style={{ margin: 0 }}>{course.title}</h1>
        <p>{course.subtitle}</p>
        <p style={{ fontSize: '0.85rem', color: 'var(--muted)' }}>
          By <strong>{course.instructor}</strong> ({course.instructorRole}) · {formatDuration(course.durationHours)} · <Star size={14} style={{ display: 'inline' }} aria-hidden="true" /> {course.rating} · <strong>{formatPrice(course.price)}</strong>
        </p>
        <div className="sf-row-actions">
          {isEnrolled ? (
            <Link className="ds-button ds-button--primary" to={`/learn/${course.id}`}>
              Continue learning ({progress}%) <ArrowRight size={15} aria-hidden="true" />
            </Link>
          ) : (
            <Button onClick={() => enrollInCourse(course.id)}>Enroll in course</Button>
          )}
          <Button variant="outline" onClick={() => toggleWishlist(course.id)}>
            <Heart size={15} fill={isWishlisted ? 'currentColor' : 'none'} aria-hidden="true" />
            {isWishlisted ? 'Wishlisted' : 'Add to wishlist'}
          </Button>
          <Button variant="outline" onClick={() => toggleBookmark(course.id)}>
            <Bookmark size={15} fill={isBookmarked ? 'currentColor' : 'none'} aria-hidden="true" />
            {isBookmarked ? 'Bookmarked' : 'Bookmark'}
          </Button>
        </div>
      </header>

      <div className="sf-grid-2">
        <section className="sf-card">
          <h2>About this course</h2>
          <p>{course.description}</p>
          <h3>What you’ll learn</h3>
          <ul className="sf-feature-list">
            {(course.outcomes || []).map((outcome) => (
              <li key={outcome}><Check size={14} aria-hidden="true" /> {outcome}</li>
            ))}
          </ul>
        </section>

        <section className="sf-card">
          <h2>Curriculum ({course.lessons.length} lessons)</h2>
          <ol className="sf-lesson-list">
            {course.lessons.map((lesson, idx) => (
              <li className="sf-lesson-btn" key={lesson.id}>
                <span><strong>{idx + 1}.</strong> {lesson.title}</span>
                <span style={{ color: 'var(--muted)', fontSize: '0.78rem' }}>{lesson.duration}</span>
              </li>
            ))}
          </ol>
        </section>
      </div>

      <section className="sf-card" aria-labelledby="course-reviews-heading">
        <h2 id="course-reviews-heading">Student reviews ({courseReviews.length})</h2>
        {courseReviews.map((review) => (
          <article key={review.id} style={{ paddingTop: '0.75rem', borderTop: '1px solid var(--line)' }}>
            <strong>{review.author}</strong> · {review.rating}/5 <span style={{ color: 'var(--muted)', fontSize: '0.8rem' }}>({review.date})</span>
            <p>{review.comment}</p>
            {review.reply && <p style={{ fontSize: '0.82rem', color: 'var(--purple)' }}>Instructor reply: {review.reply}</p>}
          </article>
        ))}
        <form className="sf-form" onSubmit={handleReviewSubmit}>
          <label className="ds-label" htmlFor="review-rating">Rating
            <select id="review-rating" className="ds-control ds-select" value={rating} onChange={(e) => setRating(e.target.value)} style={{ marginTop: 6, maxWidth: 160 }}>
              {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} stars</option>)}
            </select>
          </label>
          <Textarea label="Write a review" value={comment} onChange={(e) => setComment(e.target.value)} placeholder="Share what you found helpful..." />
          {reviewNotice && <p role="status">{reviewNotice}</p>}
          <Button type="submit" size="small">Submit review</Button>
        </form>
      </section>
    </main>
  )
}

export default CourseDetailsPage

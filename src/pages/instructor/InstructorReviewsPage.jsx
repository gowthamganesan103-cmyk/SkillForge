import { useState } from 'react'
import { Star } from 'lucide-react'
import { Badge, Button, Select, Textarea } from '../../components/ui/index.jsx'
import { useLearning } from '../../features/learning/useLearning.js'
import '../../styles/app-pages.css'

function InstructorReviewsPage() {
  const { courses, reviews, replyToReview } = useLearning()
  const [minRating, setMinRating] = useState('all')
  const [drafts, setDrafts] = useState({})

  const visible = reviews.filter((r) => minRating === 'all' || r.rating >= Number(minRating))

  return (
    <main className="sf-page">
      <header className="sf-page-header">
        <div>
          <span className="sf-kicker">INSTRUCTOR FEEDBACK</span>
          <h1>Reviews management</h1>
          <p>Filter learner reviews and post public replies.</p>
        </div>
        <div style={{ minWidth: 180 }}>
          <Select
            label="Minimum rating"
            value={minRating}
            onChange={(e) => setMinRating(e.target.value)}
            options={[
              { value: 'all', label: 'All ratings' },
              { value: '5', label: '5 stars' },
              { value: '4', label: '4+ stars' },
            ]}
          />
        </div>
      </header>

      <div className="sf-grid-auto" style={{ gridTemplateColumns: '1fr' }}>
        {visible.map((review) => {
          const course = courses.find((c) => c.id === review.courseId)
          return (
            <article className="sf-card" key={review.id}>
              <div className="sf-row-actions" style={{ justifyContent: 'space-between' }}>
                <div>
                  <strong>{review.author}</strong> · <span style={{ color: 'var(--muted)' }}>{course?.title || review.courseId}</span>
                </div>
                <Badge variant="primary"><Star size={12} style={{ marginRight: 4 }} aria-hidden="true" /> {review.rating}/5</Badge>
              </div>
              <p>{review.comment}</p>
              {review.reply ? (
                <div className="sf-banner">Your reply: {review.reply}</div>
              ) : (
                <form
                  className="sf-form"
                  onSubmit={(e) => {
                    e.preventDefault()
                    const text = drafts[review.id] || ''
                    if (text.trim().length < 2) return
                    replyToReview(review.id, text)
                  }}
                >
                  <Textarea
                    label={`Reply to ${review.author}`}
                    value={drafts[review.id] || ''}
                    onChange={(e) => setDrafts((prev) => ({ ...prev, [review.id]: e.target.value }))}
                  />
                  <Button size="small" type="submit">Post reply</Button>
                </form>
              )}
            </article>
          )
        })}
      </div>
    </main>
  )
}

export default InstructorReviewsPage

import { ArrowRight, BookOpen, DollarSign, Plus, Star, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge } from '../../components/ui/index.jsx'
import { useLearning } from '../../features/learning/useLearning.js'
import { formatCompactNumber, formatPrice } from '../../utils/formatters.js'
import '../../styles/app-pages.css'

function InstructorOverviewPage() {
  const { courses, reviews } = useLearning()
  const totalStudents = courses.reduce((sum, c) => sum + (c.students || 0), 0)
  const publishedCount = courses.filter((c) => c.status === 'Published').length
  const estimatedEarnings = courses.reduce((sum, c) => sum + (c.price || 0) * Math.round((c.students || 0) * 0.1), 0)
  const avgRating = courses.length
    ? (courses.reduce((sum, c) => sum + (c.rating || 0), 0) / courses.length).toFixed(1)
    : '0.0'

  return (
    <main className="sf-page">
      <header className="sf-page-header">
        <div>
          <span className="sf-kicker">INSTRUCTOR STUDIO · DEMO DATA</span>
          <h1>Instructor overview</h1>
          <p>Manage courses, track learner outcomes, and reply to student feedback.</p>
        </div>
        <Link className="ds-button ds-button--primary ds-button--small" to="/instructor/courses/new">
          <Plus size={15} aria-hidden="true" /> Create course
        </Link>
      </header>

      <section className="sf-grid-kpi" aria-label="Instructor metrics">
        <article className="sf-card">
          <span className="sf-kpi-label"><BookOpen size={14} style={{ display: 'inline', marginRight: 4 }} aria-hidden="true" /> Published courses</span>
          <strong className="sf-kpi-value">{publishedCount}</strong>
        </article>
        <article className="sf-card">
          <span className="sf-kpi-label"><Users size={14} style={{ display: 'inline', marginRight: 4 }} aria-hidden="true" /> Total students</span>
          <strong className="sf-kpi-value">{formatCompactNumber(totalStudents)}</strong>
        </article>
        <article className="sf-card">
          <span className="sf-kpi-label"><DollarSign size={14} style={{ display: 'inline', marginRight: 4 }} aria-hidden="true" /> Demo earnings</span>
          <strong className="sf-kpi-value">{formatPrice(estimatedEarnings)}</strong>
        </article>
        <article className="sf-card">
          <span className="sf-kpi-label"><Star size={14} style={{ display: 'inline', marginRight: 4 }} aria-hidden="true" /> Average rating</span>
          <strong className="sf-kpi-value">{avgRating}</strong>
        </article>
      </section>

      <div className="sf-grid-2">
        <section className="sf-card">
          <div className="sf-row-actions" style={{ justifyContent: 'space-between' }}>
            <h2>Quick actions</h2>
          </div>
          <Link className="sf-lesson-btn" to="/instructor/courses"><span>Manage courses</span><ArrowRight size={14} aria-hidden="true" /></Link>
          <Link className="sf-lesson-btn" to="/instructor/analytics"><span>Students &amp; analytics</span><ArrowRight size={14} aria-hidden="true" /></Link>
          <Link className="sf-lesson-btn" to="/instructor/reviews"><span>Reviews ({reviews.length})</span><ArrowRight size={14} aria-hidden="true" /></Link>
        </section>

        <section className="sf-card">
          <h2>Recent course updates</h2>
          {courses.slice(0, 4).map((course) => (
            <div className="sf-lesson-btn" key={course.id}>
              <span>{course.title}</span>
              <Badge variant={course.status === 'Published' ? 'success' : 'warning'}>{course.status}</Badge>
            </div>
          ))}
        </section>
      </div>
    </main>
  )
}

export default InstructorOverviewPage

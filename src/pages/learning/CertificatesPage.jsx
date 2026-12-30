import { Award, Printer } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge, Button, EmptyState } from '../../components/ui/index.jsx'
import { useAuth } from '../../features/auth/useAuth.js'
import { useLearning } from '../../features/learning/useLearning.js'
import '../../styles/app-pages.css'

function CertificatesPage() {
  const { user } = useAuth()
  const { courses, enrollments, getProgress } = useLearning()
  const learnerName = user?.name || 'Alex Morgan'

  const completed = courses.filter((course) => enrollments[course.id] && getProgress(course.id) === 100)

  return (
    <main className="sf-page">
      <header className="sf-page-header">
        <div>
          <span className="sf-kicker">ACHIEVEMENTS · DEMO CREDENTIALS</span>
          <h1>Certificates</h1>
          <p>Download or print completion certificates earned in this demo workspace.</p>
        </div>
        <Badge variant="neutral">ILLUSTRATIVE ONLY</Badge>
      </header>

      {completed.length > 0 ? (
        <div className="sf-grid-auto">
          {completed.map((course) => (
            <article className="sf-certificate" key={course.id}>
              <Award size={34} style={{ margin: '0 auto', color: 'var(--purple)' }} aria-hidden="true" />
              <span className="sf-kicker">CERTIFICATE OF COMPLETION</span>
              <h2 style={{ margin: 0 }}>{course.title}</h2>
              <p style={{ margin: 0 }}>Awarded to <strong>{learnerName}</strong></p>
              <p style={{ margin: 0, color: 'var(--muted)', fontSize: '0.8rem' }}>
                Instructor: {course.instructor} · Demo ID: SF-{course.id.slice(0, 6).toUpperCase()}
              </p>
              <Button size="small" variant="outline" onClick={() => window.print()}>
                <Printer size={14} aria-hidden="true" /> Print certificate
              </Button>
            </article>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={Award}
          title="No certificates unlocked yet"
          description="Complete 100% of lessons in any enrolled course to preview your completion certificate here."
          action={<Link className="ds-button ds-button--primary ds-button--small" to="/my-courses">Go to My Courses</Link>}
        />
      )}
    </main>
  )
}

export default CertificatesPage

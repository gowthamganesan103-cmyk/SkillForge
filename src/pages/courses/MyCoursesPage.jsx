import { useState } from 'react'
import { ArrowRight, BookOpen, CheckCircle2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge, EmptyState, Tabs } from '../../components/ui/index.jsx'
import { useLearning } from '../../features/learning/useLearning.js'
import { formatDuration } from '../../utils/formatters.js'
import '../../styles/app-pages.css'

function MyCoursesPage() {
  const { courses, enrollments, getProgress } = useLearning()
  const [tab, setTab] = useState('active')

  const enrolledCourses = courses
    .filter((course) => Boolean(enrollments[course.id]))
    .map((course) => ({ ...course, progress: getProgress(course.id) }))

  const activeCourses = enrolledCourses.filter((c) => c.progress < 100)
  const completedCourses = enrolledCourses.filter((c) => c.progress === 100)
  const visible = tab === 'completed' ? completedCourses : activeCourses

  return (
    <main className="sf-page">
      <header className="sf-page-header">
        <div>
          <span className="sf-kicker">MY LEARNING</span>
          <h1>My courses</h1>
          <p>Resume active tracks or revisit completed courses and certificates.</p>
        </div>
        <Link className="ds-button ds-button--outline ds-button--small" to="/courses">Browse catalog</Link>
      </header>

      <Tabs
        ariaLabel="Course status filter"
        activeTab={tab}
        onChange={setTab}
        tabs={[
          { id: 'active', label: 'In progress', count: activeCourses.length },
          { id: 'completed', label: 'Completed', count: completedCourses.length },
        ]}
      />

      {visible.length > 0 ? (
        <div className="sf-grid-auto">
          {visible.map((course) => (
            <article className="sf-card" key={course.id}>
              <div className="sf-row-actions" style={{ justifyContent: 'space-between' }}>
                <Badge variant="primary">{course.category}</Badge>
                {course.progress === 100 && <Badge variant="success"><CheckCircle2 size={12} style={{ marginRight: 4 }} aria-hidden="true" /> Completed</Badge>}
              </div>
              <h2>{course.title}</h2>
              <p>{course.instructor} · {formatDuration(course.durationHours)}</p>
              <div className="sf-row-actions" style={{ justifyContent: 'space-between', fontSize: '0.82rem' }}>
                <span>Progress</span><strong>{course.progress}%</strong>
              </div>
              <div className="sf-progress-track" role="progressbar" aria-label={`${course.title} progress`} aria-valuenow={course.progress} aria-valuemin={0} aria-valuemax={100}>
                <span className="sf-progress-fill" style={{ width: `${course.progress}%` }} />
              </div>
              <Link className="ds-button ds-button--primary ds-button--small" to={`/learn/${course.id}`}>
                {course.progress === 100 ? 'Review course' : 'Continue learning'} <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={BookOpen}
          title={tab === 'completed' ? 'No completed courses yet' : 'No active courses'}
          description={tab === 'completed' ? 'Finish all lessons in a course to earn a completion badge.' : 'Explore the catalog to enroll in your next course.'}
          action={<Link className="ds-button ds-button--primary ds-button--small" to="/courses">Explore courses</Link>}
        />
      )}
    </main>
  )
}

export default MyCoursesPage

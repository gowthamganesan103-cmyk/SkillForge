import { useState } from 'react'
import { ArrowLeft, CheckCircle2, FileText, PlayCircle } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { Badge, Button, EmptyState, Tabs, Textarea } from '../../components/ui/index.jsx'
import { useLearning } from '../../features/learning/useLearning.js'
import '../../styles/app-pages.css'

function CoursePlayerPage() {
  const { courseId } = useParams()
  const { courses, enrollments, lessonNotes, toggleLessonComplete, saveLessonNote, getProgress } = useLearning()
  const course = courses.find((item) => item.id === courseId)
  const [selectedLessonId, setSelectedLessonId] = useState(course?.lessons?.[0]?.id || '')
  const [activeTab, setActiveTab] = useState('notes')
  const [noteStatus, setNoteStatus] = useState('')

  if (!course) {
    return (
      <main className="sf-page">
        <EmptyState
          title="Course not found"
          description="Select a course from the catalog to begin learning."
          action={<Link className="ds-button ds-button--outline ds-button--small" to="/courses">Browse courses</Link>}
        />
      </main>
    )
  }

  const lesson = course.lessons.find((item) => item.id === selectedLessonId) || course.lessons[0]
  const completedLessons = enrollments[course.id]?.completedLessons || []
  const isCompleted = completedLessons.includes(lesson.id)
  const progress = getProgress(course.id)
  const noteValue = lessonNotes[lesson.id] || ''

  function handleSaveNote(event) {
    event.preventDefault()
    saveLessonNote(lesson.id, noteValue)
    setNoteStatus('Notes saved locally.')
  }

  return (
    <main className="sf-page">
      <header className="sf-page-header">
        <div>
          <span className="sf-kicker">LEARNING PLAYER · {course.category.toUpperCase()}</span>
          <h1>{course.title}</h1>
          <p>{completedLessons.length} of {course.lessons.length} lessons completed ({progress}%)</p>
        </div>
        <div className="sf-row-actions">
          <Link className="ds-button ds-button--outline ds-button--small" to={`/learn/${course.id}/quiz`}>Quiz &amp; Assignment</Link>
          <Link className="text-link" to="/my-courses"><ArrowLeft size={14} aria-hidden="true" /> My courses</Link>
        </div>
      </header>

      <div className="sf-progress-track" role="progressbar" aria-label={`${course.title} progress`} aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
        <span className="sf-progress-fill" style={{ width: `${progress}%` }} />
      </div>

      <div className="sf-player-grid">
        <section className="sf-card">
          <div className="sf-video-stage">
            <PlayCircle size={44} aria-hidden="true" />
            <h2 style={{ color: '#fff', margin: 0 }}>{lesson.title}</h2>
            <p style={{ color: 'rgba(255,255,255,0.85)', margin: 0 }}>{lesson.duration} · Simulated lesson preview</p>
          </div>
          <p>{lesson.summary}</p>
          <div className="sf-row-actions">
            <Button onClick={() => toggleLessonComplete(course.id, lesson.id)}>
              <CheckCircle2 size={16} aria-hidden="true" />
              {isCompleted ? 'Mark incomplete' : 'Mark complete'}
            </Button>
            {progress === 100 && (
              <Link className="ds-button ds-button--secondary ds-button--small" to="/certificates">View certificate</Link>
            )}
          </div>

          <Tabs
            ariaLabel="Lesson tools"
            activeTab={activeTab}
            onChange={(tab) => { setActiveTab(tab); setNoteStatus('') }}
            tabs={[
              { id: 'notes', label: 'Notes' },
              { id: 'resources', label: 'Resources' },
            ]}
          />

          {activeTab === 'notes' ? (
            <form className="sf-form" onSubmit={handleSaveNote}>
              <Textarea
                label="Lesson notes"
                value={noteValue}
                onChange={(e) => { saveLessonNote(lesson.id, e.target.value); setNoteStatus('') }}
                placeholder="Write key takeaways for this lesson..."
              />
              {noteStatus && <p className="sf-banner" role="status">{noteStatus}</p>}
              <Button size="small" type="submit">Save notes</Button>
            </form>
          ) : (
            <div className="sf-lesson-btn">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <FileText size={16} aria-hidden="true" /> {lesson.resource}
              </span>
              <Badge variant="neutral">Sample file</Badge>
            </div>
          )}
        </section>

        <aside className="sf-card">
          <h2>Curriculum</h2>
          <ul className="sf-lesson-list">
            {course.lessons.map((item, index) => {
              const done = completedLessons.includes(item.id)
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    className={`sf-lesson-btn${item.id === lesson.id ? ' is-active' : ''}`}
                    onClick={() => { setSelectedLessonId(item.id); setNoteStatus('') }}
                  >
                    <span><strong>{index + 1}.</strong> {item.title}</span>
                    {done ? <Badge variant="success">Done</Badge> : <span style={{ color: 'var(--muted)', fontSize: '0.75rem' }}>{item.duration}</span>}
                  </button>
                </li>
              )
            })}
          </ul>
        </aside>
      </div>
    </main>
  )
}

export default CoursePlayerPage

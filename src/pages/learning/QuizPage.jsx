import { useState } from 'react'
import { ArrowLeft, CheckCircle2 } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { Badge, Button, EmptyState, Textarea } from '../../components/ui/index.jsx'
import { useLearning } from '../../features/learning/useLearning.js'
import '../../styles/app-pages.css'

function QuizPage() {
  const { courseId } = useParams()
  const { courses, quizResults, assignments, recordQuizResult, submitAssignment } = useLearning()
  const course = courses.find((item) => item.id === courseId)
  const [answers, setAnswers] = useState({})
  const [submission, setSubmission] = useState(assignments[courseId]?.text || '')
  const [quizError, setQuizError] = useState('')
  const [assignmentNotice, setAssignmentNotice] = useState('')

  if (!course) {
    return (
      <main className="sf-page">
        <EmptyState
          title="Assessment not found"
          description="Return to My Courses to open a valid course assessment."
          action={<Link className="ds-button ds-button--outline ds-button--small" to="/my-courses">My courses</Link>}
        />
      </main>
    )
  }

  const savedResult = quizResults[course.id]
  const savedAssignment = assignments[course.id]

  function handleQuizSubmit(event) {
    event.preventDefault()
    if (Object.keys(answers).length < course.quiz.length) {
      setQuizError('Please answer every question before submitting.')
      return
    }
    setQuizError('')
    const score = course.quiz.reduce(
      (sum, q) => sum + (Number(answers[q.id]) === q.correctIndex ? 1 : 0),
      0,
    )
    recordQuizResult(course.id, score, course.quiz.length)
  }

  function handleAssignmentSubmit(event) {
    event.preventDefault()
    if (submission.trim().length < 10) {
      setAssignmentNotice('Enter at least 10 characters before submitting.')
      return
    }
    submitAssignment(course.id, submission)
    setAssignmentNotice('Assignment submitted in this demo session.')
  }

  return (
    <main className="sf-page">
      <header className="sf-page-header">
        <div>
          <span className="sf-kicker">ASSESSMENTS</span>
          <h1>{course.title}</h1>
          <p>Check your understanding and submit your practical assignment.</p>
        </div>
        <Link className="text-link" to={`/learn/${course.id}`}><ArrowLeft size={14} aria-hidden="true" /> Back to player</Link>
      </header>

      <section className="sf-card" aria-labelledby="quiz-heading">
        <div className="sf-row-actions" style={{ justifyContent: 'space-between' }}>
          <h2 id="quiz-heading">Course Quiz</h2>
          {savedResult && <Badge variant={savedResult.percentage >= 70 ? 'success' : 'warning'}>Score: {savedResult.score}/{savedResult.total} ({savedResult.percentage}%)</Badge>}
        </div>
        <form className="sf-form" onSubmit={handleQuizSubmit}>
          {course.quiz.map((question, idx) => (
            <fieldset key={question.id} style={{ border: '1px solid var(--line)', borderRadius: 'var(--radius-md)', padding: '0.9rem' }}>
              <legend style={{ fontWeight: 600, padding: '0 0.35rem' }}>{idx + 1}. {question.question}</legend>
              <div style={{ display: 'grid', gap: '0.45rem', marginTop: '0.5rem' }}>
                {question.options.map((opt, optIdx) => (
                  <label key={opt} style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: '0.9rem' }}>
                    <input
                      type="radio"
                      name={question.id}
                      value={optIdx}
                      checked={Number(answers[question.id]) === optIdx}
                      onChange={() => setAnswers((prev) => ({ ...prev, [question.id]: optIdx }))}
                    />
                    <span>{opt}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          ))}
          {quizError && <p className="sf-banner sf-banner--danger" role="alert">{quizError}</p>}
          {savedResult && (
            <p className="sf-banner" role="status">
              <CheckCircle2 size={15} style={{ display: 'inline', marginRight: 6 }} aria-hidden="true" />
              Latest score: {savedResult.score} / {savedResult.total} ({savedResult.percentage}%).
            </p>
          )}
          <Button type="submit">Submit quiz</Button>
        </form>
      </section>

      {course.assignment && (
        <section className="sf-card" aria-labelledby="assignment-heading">
          <div className="sf-row-actions" style={{ justifyContent: 'space-between' }}>
            <h2 id="assignment-heading">Assignment: {course.assignment.title}</h2>
            {savedAssignment && <Badge variant="success">{savedAssignment.status}</Badge>}
          </div>
          <p>{course.assignment.instructions} (Due {course.assignment.dueDate})</p>
          <form className="sf-form" onSubmit={handleAssignmentSubmit}>
            <Textarea label="Your submission" value={submission} onChange={(e) => setSubmission(e.target.value)} placeholder="Paste your summary, link, or notes..." />
            {assignmentNotice && <p role="status">{assignmentNotice}</p>}
            <Button size="small" type="submit">Submit assignment</Button>
          </form>
        </section>
      )}
    </main>
  )
}

export default QuizPage

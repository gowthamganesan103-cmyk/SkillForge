import { Download } from 'lucide-react'
import { Button } from '../../components/ui/index.jsx'
import { useLearning } from '../../features/learning/useLearning.js'
import { buildCsv, downloadCsv } from '../../utils/csvExport.js'
import { formatPrice } from '../../utils/formatters.js'
import '../../styles/app-pages.css'

function InstructorAnalyticsPage() {
  const { courses, users } = useLearning()
  const students = users.filter((u) => u.role === 'student')
  const totalRevenue = courses.reduce((sum, c) => sum + (c.price || 0) * Math.round((c.students || 0) * 0.1), 0)

  function handleExport() {
    const csv = buildCsv(
      [
        { key: 'title', label: 'Course' },
        { key: 'students', label: 'Students' },
        { key: 'rating', label: 'Rating' },
        { key: 'status', label: 'Status' },
      ],
      courses,
    )
    downloadCsv('skillforge-instructor-analytics.csv', csv)
  }

  return (
    <main className="sf-page">
      <header className="sf-page-header">
        <div>
          <span className="sf-kicker">INSTRUCTOR ANALYTICS · DEMO DATA</span>
          <h1>Students &amp; earnings</h1>
          <p>Review enrollment trends, completion rates, and estimated demo earnings.</p>
        </div>
        <Button size="small" variant="outline" onClick={handleExport}>
          <Download size={14} aria-hidden="true" /> Export CSV
        </Button>
      </header>

      <section className="sf-grid-kpi">
        <article className="sf-card"><span className="sf-kpi-label">Active learners</span><strong className="sf-kpi-value">{students.length}</strong></article>
        <article className="sf-card"><span className="sf-kpi-label">Avg completion</span><strong className="sf-kpi-value">68%</strong></article>
        <article className="sf-card"><span className="sf-kpi-label">Estimated earnings</span><strong className="sf-kpi-value">{formatPrice(totalRevenue)}</strong></article>
      </section>

      <section className="sf-card">
        <h2>Enrollment performance</h2>
        {courses.map((course) => {
          const width = Math.min(100, Math.round(((course.students || 0) / 4000) * 100))
          return (
            <div key={course.id} style={{ display: 'grid', gap: 6 }}>
              <div className="sf-row-actions" style={{ justifyContent: 'space-between', fontSize: '0.85rem' }}>
                <span>{course.title}</span>
                <strong>{course.students || 0} learners</strong>
              </div>
              <div className="sf-progress-track">
                <span className="sf-progress-fill" style={{ width: `${width}%` }} />
              </div>
            </div>
          )
        })}
      </section>

      <div className="sf-table-wrap">
        <table className="sf-table" aria-label="Enrolled students">
          <thead>
            <tr>
              <th scope="col">Student</th>
              <th scope="col">Email</th>
              <th scope="col">Courses</th>
              <th scope="col">Status</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <tr key={s.id}>
                <td><strong>{s.name}</strong></td>
                <td>{s.email}</td>
                <td>{s.courses}</td>
                <td>{s.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  )
}

export default InstructorAnalyticsPage

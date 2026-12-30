import { ArrowRight, BookOpen, FolderKanban, ShieldCheck, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge } from '../../components/ui/index.jsx'
import { useLearning } from '../../features/learning/useLearning.js'
import '../../styles/app-pages.css'

function AdminOverviewPage() {
  const { users, courses, categories, activityLogs } = useLearning()
  const pendingCourses = courses.filter((c) => c.status === 'Pending Review')

  return (
    <main className="sf-page">
      <header className="sf-page-header">
        <div>
          <span className="sf-kicker">ADMIN CONSOLE · DEMO DATA</span>
          <h1>Admin overview</h1>
          <p>Monitor users, approve courses, manage categories, and review platform activity.</p>
        </div>
        <Badge variant="primary">ROLE: ADMIN</Badge>
      </header>

      <section className="sf-grid-kpi" aria-label="Platform KPIs">
        <article className="sf-card"><span className="sf-kpi-label"><Users size={14} style={{ display: 'inline', marginRight: 4 }} aria-hidden="true" /> Total users</span><strong className="sf-kpi-value">{users.length}</strong></article>
        <article className="sf-card"><span className="sf-kpi-label"><BookOpen size={14} style={{ display: 'inline', marginRight: 4 }} aria-hidden="true" /> Total courses</span><strong className="sf-kpi-value">{courses.length}</strong></article>
        <article className="sf-card"><span className="sf-kpi-label"><ShieldCheck size={14} style={{ display: 'inline', marginRight: 4 }} aria-hidden="true" /> Pending approvals</span><strong className="sf-kpi-value">{pendingCourses.length}</strong></article>
        <article className="sf-card"><span className="sf-kpi-label"><FolderKanban size={14} style={{ display: 'inline', marginRight: 4 }} aria-hidden="true" /> Categories</span><strong className="sf-kpi-value">{categories.length}</strong></article>
      </section>

      <div className="sf-grid-2">
        <section className="sf-card">
          <h2>Management tools</h2>
          <Link className="sf-lesson-btn" to="/admin/users"><span>User management</span><ArrowRight size={14} aria-hidden="true" /></Link>
          <Link className="sf-lesson-btn" to="/admin/courses"><span>Course approvals ({pendingCourses.length})</span><ArrowRight size={14} aria-hidden="true" /></Link>
          <Link className="sf-lesson-btn" to="/admin/categories"><span>Category management</span><ArrowRight size={14} aria-hidden="true" /></Link>
          <Link className="sf-lesson-btn" to="/admin/analytics"><span>Analytics &amp; activity logs</span><ArrowRight size={14} aria-hidden="true" /></Link>
        </section>

        <section className="sf-card">
          <h2>Recent activity logs</h2>
          {activityLogs.slice(0, 4).map((log) => (
            <div key={log.id} style={{ paddingTop: 8, borderTop: '1px solid var(--line)', fontSize: '0.85rem' }}>
              <strong>{log.actor}</strong>: {log.action}
              <div style={{ color: 'var(--muted)', fontSize: '0.75rem' }}>{log.timestamp}</div>
            </div>
          ))}
        </section>
      </div>
    </main>
  )
}

export default AdminOverviewPage

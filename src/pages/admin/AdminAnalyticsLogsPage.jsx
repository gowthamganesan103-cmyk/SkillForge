import { Download } from 'lucide-react'
import { Button } from '../../components/ui/index.jsx'
import { useLearning } from '../../features/learning/useLearning.js'
import { buildCsv, downloadCsv } from '../../utils/csvExport.js'
import '../../styles/app-pages.css'

function AdminAnalyticsLogsPage() {
  const { users, courses, activityLogs } = useLearning()

  function handleExportLogs() {
    const csv = buildCsv(
      [
        { key: 'timestamp', label: 'Timestamp' },
        { key: 'actor', label: 'Actor' },
        { key: 'action', label: 'Action' },
      ],
      activityLogs,
    )
    downloadCsv('skillforge-activity-logs.csv', csv)
  }

  return (
    <main className="sf-page">
      <header className="sf-page-header">
        <div>
          <span className="sf-kicker">ADMIN REPORTS</span>
          <h1>Analytics &amp; activity logs</h1>
          <p>Platform-wide metrics and auditable demo activity history.</p>
        </div>
        <Button size="small" variant="outline" onClick={handleExportLogs}>
          <Download size={14} aria-hidden="true" /> Export logs CSV
        </Button>
      </header>

      <section className="sf-grid-kpi">
        <article className="sf-card"><span className="sf-kpi-label">Active users</span><strong className="sf-kpi-value">{users.filter((u) => u.status === 'Active').length}</strong></article>
        <article className="sf-card"><span className="sf-kpi-label">Published courses</span><strong className="sf-kpi-value">{courses.filter((c) => c.status === 'Published').length}</strong></article>
        <article className="sf-card"><span className="sf-kpi-label">Audit entries</span><strong className="sf-kpi-value">{activityLogs.length}</strong></article>
      </section>

      <div className="sf-table-wrap">
        <table className="sf-table" aria-label="Activity logs">
          <thead>
            <tr>
              <th scope="col">Timestamp</th>
              <th scope="col">Actor</th>
              <th scope="col">Action</th>
            </tr>
          </thead>
          <tbody>
            {activityLogs.map((log) => (
              <tr key={log.id}>
                <td>{log.timestamp}</td>
                <td><strong>{log.actor}</strong></td>
                <td>{log.action}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  )
}

export default AdminAnalyticsLogsPage

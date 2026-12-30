import { useState } from 'react'
import { Bell, CheckCheck, Trash2 } from 'lucide-react'
import { Badge, Button, EmptyState, Tabs } from '../../components/ui/index.jsx'
import { useLearning } from '../../features/learning/useLearning.js'
import '../../styles/app-pages.css'

function NotificationsPage() {
  const { notifications, markNotificationRead, markAllNotificationsRead, clearNotifications } = useLearning()
  const [tab, setTab] = useState('all')

  const unread = notifications.filter((n) => !n.read)
  const visible = tab === 'unread' ? unread : notifications

  return (
    <main className="sf-page">
      <header className="sf-page-header">
        <div>
          <span className="sf-kicker">INBOX</span>
          <h1>Notifications</h1>
          <p>Stay on top of lessons, deadlines, achievements, and community replies.</p>
        </div>
        <div className="sf-row-actions">
          <Button size="small" variant="outline" onClick={markAllNotificationsRead}>
            <CheckCheck size={14} aria-hidden="true" /> Mark all read
          </Button>
          <Button size="small" variant="ghost" onClick={clearNotifications}>
            <Trash2 size={14} aria-hidden="true" /> Clear all
          </Button>
        </div>
      </header>

      <Tabs
        ariaLabel="Notification filter"
        activeTab={tab}
        onChange={setTab}
        tabs={[
          { id: 'all', label: 'All', count: notifications.length },
          { id: 'unread', label: 'Unread', count: unread.length },
        ]}
      />

      {visible.length > 0 ? (
        <div style={{ display: 'grid', gap: '0.75rem' }}>
          {visible.map((n) => (
            <article className="sf-card" key={n.id}>
              <div className="sf-row-actions" style={{ justifyContent: 'space-between' }}>
                <div className="sf-row-actions">
                  <strong>{n.title}</strong>
                  {!n.read && <Badge variant="primary">Unread</Badge>}
                </div>
                <span style={{ color: 'var(--muted)', fontSize: '0.8rem' }}>{n.time}</span>
              </div>
              <p>{n.message}</p>
              {!n.read && (
                <div>
                  <Button size="small" variant="outline" onClick={() => markNotificationRead(n.id)}>Mark as read</Button>
                </div>
              )}
            </article>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={Bell}
          title="All caught up"
          description="You have no notifications matching this filter."
        />
      )}
    </main>
  )
}

export default NotificationsPage

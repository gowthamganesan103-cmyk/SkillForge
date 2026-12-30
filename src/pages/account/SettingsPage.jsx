import { useState } from 'react'
import { CheckCircle2 } from 'lucide-react'
import { Button, Input } from '../../components/ui/index.jsx'
import ThemeToggle from '../../components/ThemeToggle.jsx'
import { useLearning } from '../../features/learning/useLearning.js'
import '../../styles/app-pages.css'

function SettingsPage({ theme = 'light', onToggleTheme = () => {} }) {
  const { settings, updateSettings, resetDemoData } = useLearning()
  const [passwords, setPasswords] = useState({ current: '', next: '', confirm: '' })
  const [pwNotice, setPwNotice] = useState('')
  const [resetNotice, setResetNotice] = useState('')

  function handlePasswordChange(event) {
    event.preventDefault()
    if (passwords.next.length < 8) {
      setPwNotice('New password must be at least 8 characters.')
      return
    }
    if (passwords.next !== passwords.confirm) {
      setPwNotice('Passwords do not match.')
      return
    }
    setPwNotice('Demo password validation passed (not stored).')
    setPasswords({ current: '', next: '', confirm: '' })
  }

  return (
    <main className="sf-page">
      <header className="sf-page-header">
        <div>
          <span className="sf-kicker">PREFERENCES</span>
          <h1>Settings</h1>
          <p>Manage appearance, notifications, privacy, and demo workspace data.</p>
        </div>
        <ThemeToggle theme={theme} onToggleTheme={onToggleTheme} />
      </header>

      <div className="sf-grid-2">
        <section className="sf-card">
          <h2>Notifications &amp; Privacy</h2>
          {[
            ['emailUpdates', 'Course update emails'],
            ['deadlineReminders', 'Assignment deadline reminders'],
            ['weeklyDigest', 'Weekly learning digest'],
            ['publicProfile', 'Allow learners to view my demo profile'],
            ['showStreakOnLeaderboard', 'Show my streak on leaderboard'],
          ].map(([key, label]) => (
            <label key={key} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, fontSize: '0.9rem', cursor: 'pointer' }}>
              <span>{label}</span>
              <input
                type="checkbox"
                checked={Boolean(settings[key])}
                onChange={(e) => updateSettings({ [key]: e.target.checked })}
              />
            </label>
          ))}
        </section>

        <section className="sf-card">
          <h2>Change password (demo)</h2>
          <form className="sf-form" onSubmit={handlePasswordChange}>
            <Input label="Current password" type="password" value={passwords.current} onChange={(e) => setPasswords((p) => ({ ...p, current: e.target.value }))} />
            <Input label="New password" type="password" value={passwords.next} onChange={(e) => setPasswords((p) => ({ ...p, next: e.target.value }))} />
            <Input label="Confirm new password" type="password" value={passwords.confirm} onChange={(e) => setPasswords((p) => ({ ...p, confirm: e.target.value }))} />
            {pwNotice && <p role="status" className="sf-banner">{pwNotice}</p>}
            <Button size="small" type="submit">Update password</Button>
          </form>
        </section>
      </div>

      <section className="sf-card">
        <h2>Reset demo data</h2>
        <p>Restore sample courses, enrollments, notifications, and settings back to defaults.</p>
        {resetNotice && <p role="status" className="sf-banner"><CheckCircle2 size={14} style={{ display: 'inline', marginRight: 6 }} aria-hidden="true" /> {resetNotice}</p>}
        <div>
          <Button variant="danger" size="small" onClick={() => { resetDemoData(); setResetNotice('Demo data restored to defaults.') }}>
            Reset workspace
          </Button>
        </div>
      </section>
    </main>
  )
}

export default SettingsPage

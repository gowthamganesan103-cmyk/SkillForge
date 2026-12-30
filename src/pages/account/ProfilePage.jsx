import { useState } from 'react'
import { CheckCircle2 } from 'lucide-react'
import { Avatar, Badge, Button, Input, Select, Textarea } from '../../components/ui/index.jsx'
import { useAuth } from '../../features/auth/useAuth.js'
import { useLearning } from '../../features/learning/useLearning.js'
import '../../styles/app-pages.css'

function ProfilePage() {
  const { user, loginDemo } = useAuth()
  const { profile, updateProfile, enrollments, getProgress, courses } = useLearning()
  const [name, setName] = useState(user?.name || 'Alex Morgan')
  const [title, setTitle] = useState(profile.title)
  const [location, setLocation] = useState(profile.location)
  const [bio, setBio] = useState(profile.bio)
  const [avatarTone, setAvatarTone] = useState(profile.avatarTone)
  const [notice, setNotice] = useState('')

  const completedCount = courses.filter((c) => enrollments[c.id] && getProgress(c.id) === 100).length

  function handleSave(event) {
    event.preventDefault()
    if (name.trim().length < 2) {
      setNotice('Name must be at least 2 characters.')
      return
    }
    if (user?.email) loginDemo(user.email, name.trim(), user.role)
    updateProfile({ title: title.trim(), location: location.trim(), bio: bio.trim(), avatarTone })
    setNotice('Profile saved locally.')
  }

  return (
    <main className="sf-page">
      <header className="sf-page-header">
        <div>
          <span className="sf-kicker">ACCOUNT</span>
          <h1>Profile</h1>
          <p>Update how you appear across courses, discussions, and certificates.</p>
        </div>
        <Badge variant="primary">{user?.role || 'student'}</Badge>
      </header>

      <div className="sf-grid-2">
        <form className="sf-card sf-form" onSubmit={handleSave}>
          <div className="sf-row-actions">
            <Avatar name={name} size="large" />
            <div>
              <strong>{name}</strong>
              <p style={{ margin: 0, color: 'var(--muted)' }}>{user?.email || 'demo@skillforge.local'}</p>
            </div>
          </div>
          <Input label="Display name" value={name} onChange={(e) => setName(e.target.value)} />
          <Input label="Role / Headline" value={title} onChange={(e) => setTitle(e.target.value)} />
          <Input label="Location" value={location} onChange={(e) => setLocation(e.target.value)} />
          <Select
            label="Avatar color theme"
            value={avatarTone}
            onChange={(e) => setAvatarTone(e.target.value)}
            options={[
              { value: 'violet', label: 'Violet' },
              { value: 'blue', label: 'Blue' },
              { value: 'green', label: 'Green' },
            ]}
          />
          <Textarea label="Bio" value={bio} onChange={(e) => setBio(e.target.value)} />
          {notice && (
            <p className="sf-banner" role="status">
              <CheckCircle2 size={14} style={{ display: 'inline', marginRight: 6 }} aria-hidden="true" /> {notice}
            </p>
          )}
          <Button type="submit">Save profile</Button>
        </form>

        <aside className="sf-card">
          <h2>Learning snapshot</h2>
          <p>Enrolled courses: <strong>{Object.keys(enrollments).length}</strong></p>
          <p>Completed courses: <strong>{completedCount}</strong></p>
          <p>Current role: <strong>{user?.role || 'student'}</strong></p>
        </aside>
      </div>
    </main>
  )
}

export default ProfilePage

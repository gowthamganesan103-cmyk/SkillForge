import { useState } from 'react'
import { ArrowLeft, CheckCircle2, HelpCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge, Button, EmptyState, Input, Textarea } from '../../components/ui/index.jsx'
import { helpArticles } from '../../data/seedData.js'
import { useLearning } from '../../features/learning/useLearning.js'
import '../../styles/app-pages.css'

export function HelpCenterPage() {
  const [search, setSearch] = useState('')
  const filtered = helpArticles.filter((article) =>
    `${article.title} ${article.category} ${article.summary}`.toLowerCase().includes(search.trim().toLowerCase()),
  )

  return (
    <main className="sf-page">
      <header className="sf-page-header">
        <div>
          <span className="sf-kicker">HELP CENTER</span>
          <h1>How can we help?</h1>
          <p>Browse quick guides on learning paths, roles, and demo workspace data.</p>
        </div>
        <Link className="ds-button ds-button--outline ds-button--small" to="/support">Contact support</Link>
      </header>

      <div className="sf-card">
        <Input label="Search help articles" type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search guides..." />
      </div>

      {filtered.length > 0 ? (
        <div className="sf-grid-auto">
          {filtered.map((article) => (
            <article className="sf-card" key={article.id}>
              <Badge variant="primary">{article.category}</Badge>
              <h2>{article.title}</h2>
              <p>{article.summary}</p>
            </article>
          ))}
        </div>
      ) : (
        <EmptyState icon={HelpCircle} title="No guides found" description="Try a different keyword or submit a demo support ticket." />
      )}
    </main>
  )
}

export function SupportPage() {
  const { supportTickets, addSupportTicket } = useLearning()
  const [subject, setSubject] = useState('')
  const [details, setDetails] = useState('')
  const [notice, setNotice] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    if (subject.trim().length < 3 || details.trim().length < 10) {
      setNotice('Enter a subject and at least 10 characters of details.')
      return
    }
    addSupportTicket({ subject: subject.trim(), details: details.trim() })
    setSubject('')
    setDetails('')
    setNotice('Support ticket logged in this demo session.')
  }

  return (
    <main className="sf-page">
      <header className="sf-page-header">
        <div>
          <span className="sf-kicker">SUPPORT · DEMO TICKETS</span>
          <h1>Submit a support request</h1>
          <p>Need help with your SkillForge demo workspace? Log a sample ticket below.</p>
        </div>
      </header>

      <div className="sf-grid-2">
        <form className="sf-card sf-form" onSubmit={handleSubmit}>
          <Input label="Subject" value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Describe the issue" />
          <Textarea label="Details" value={details} onChange={(e) => setDetails(e.target.value)} placeholder="Include steps or page name..." />
          {notice && <p className="sf-banner" role="status"><CheckCircle2 size={14} style={{ display: 'inline', marginRight: 6 }} aria-hidden="true" /> {notice}</p>}
          <Button size="small" type="submit">Submit ticket</Button>
        </form>

        <section className="sf-card">
          <h2>Recent tickets ({supportTickets.length})</h2>
          {supportTickets.length > 0 ? supportTickets.map((t) => (
            <div className="sf-lesson-btn" key={t.id}>
              <span>{t.subject}</span>
              <Badge variant="success">{t.status}</Badge>
            </div>
          )) : <p>No tickets submitted yet.</p>}
        </section>
      </div>
    </main>
  )
}

export function NotFoundPage() {
  return (
    <main className="sf-page">
      <EmptyState
        title="Page not found"
        description="The page you requested does not exist or may have moved."
        action={<Link className="ds-button ds-button--primary ds-button--small" to="/"><ArrowLeft size={14} aria-hidden="true" /> Return home</Link>}
      />
    </main>
  )
}

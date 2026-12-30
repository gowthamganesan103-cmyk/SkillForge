import { useState } from 'react'
import { Heart, MessageSquarePlus, Send } from 'lucide-react'
import { Badge, Button, Input, Select, Textarea } from '../../components/ui/index.jsx'
import { useAuth } from '../../features/auth/useAuth.js'
import { useLearning } from '../../features/learning/useLearning.js'
import '../../styles/app-pages.css'

export function CommunityPage() {
  const { user } = useAuth()
  const { discussions, addDiscussion, addDiscussionReply, likeDiscussion } = useLearning()
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('Design')
  const [replies, setReplies] = useState({})
  const author = user?.name || 'Alex Morgan'

  function handleCreate(event) {
    event.preventDefault()
    if (title.trim().length < 5) return
    addDiscussion(title, category, author)
    setTitle('')
  }

  return (
    <main className="sf-page">
      <header className="sf-page-header">
        <div>
          <span className="sf-kicker">COMMUNITY</span>
          <h1>Discussion forum</h1>
          <p>Ask questions, share progress, and learn with fellow builders.</p>
        </div>
      </header>

      <form className="sf-card sf-form" onSubmit={handleCreate}>
        <h2>Start a discussion</h2>
        <div className="sf-grid-2">
          <Input label="Topic title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Ask a question..." />
          <Select label="Category" value={category} onChange={(e) => setCategory(e.target.value)} options={[{ value: 'Design', label: 'Design' }, { value: 'Development', label: 'Development' }, { value: 'Data & AI', label: 'Data & AI' }, { value: 'Career', label: 'Career' }]} />
        </div>
        <Button size="small" type="submit"><MessageSquarePlus size={14} aria-hidden="true" /> Post topic</Button>
      </form>

      <div style={{ display: 'grid', gap: '1rem' }}>
        {discussions.map((d) => (
          <article className="sf-card" key={d.id}>
            <div className="sf-row-actions" style={{ justifyContent: 'space-between' }}>
              <Badge variant="primary">{d.category}</Badge>
              <Button size="small" variant="ghost" onClick={() => likeDiscussion(d.id)}>
                <Heart size={14} aria-hidden="true" /> {d.likes}
              </Button>
            </div>
            <h3>{d.title}</h3>
            <p style={{ color: 'var(--muted)', fontSize: '0.8rem' }}>Posted by {d.author} · {d.createdAt}</p>
            {d.replies.map((r) => (
              <div key={r.id} style={{ paddingLeft: '0.9rem', borderLeft: '2px solid var(--line)', fontSize: '0.875rem' }}>
                <strong>{r.author}</strong>: {r.body}
              </div>
            ))}
            <form
              className="sf-row-actions"
              onSubmit={(e) => {
                e.preventDefault()
                const body = replies[d.id] || ''
                if (!body.trim()) return
                addDiscussionReply(d.id, author, body)
                setReplies((p) => ({ ...p, [d.id]: '' }))
              }}
            >
              <div style={{ flex: 1 }}>
                <Input
                  label={`Reply to ${d.title}`}
                  value={replies[d.id] || ''}
                  onChange={(e) => setReplies((p) => ({ ...p, [d.id]: e.target.value }))}
                  placeholder="Write a helpful reply..."
                />
              </div>
              <Button size="small" type="submit">Reply</Button>
            </form>
          </article>
        ))}
      </div>
    </main>
  )
}

export function MessagesPage() {
  const { user } = useAuth()
  const { conversations, sendMessage } = useLearning()
  const [selectedId, setSelectedId] = useState(conversations[0]?.id || '')
  const [draft, setDraft] = useState('')
  const active = conversations.find((c) => c.id === selectedId) || conversations[0]

  function handleSend(event) {
    event.preventDefault()
    if (!active || !draft.trim()) return
    sendMessage(active.id, user?.name || 'Alex Morgan', draft)
    setDraft('')
  }

  return (
    <main className="sf-page">
      <header className="sf-page-header">
        <div>
          <span className="sf-kicker">MESSAGES · DEMO INBOX</span>
          <h1>Messages</h1>
          <p>Chat with instructors about lessons and assignments.</p>
        </div>
      </header>

      <div className="sf-player-grid">
        <aside className="sf-card">
          <h2>Conversations</h2>
          {conversations.map((c) => (
            <button
              key={c.id}
              type="button"
              className={`sf-lesson-btn${c.id === active?.id ? ' is-active' : ''}`}
              onClick={() => setSelectedId(c.id)}
            >
              <span><strong>{c.participant}</strong> ({c.role})</span>
              {c.unread && <Badge variant="primary">New</Badge>}
            </button>
          ))}
        </aside>

        <section className="sf-card">
          <h2>{active?.participant}</h2>
          <div style={{ display: 'grid', gap: '0.65rem' }}>
            {active?.messages.map((m) => (
              <div key={m.id} className="sf-lesson-btn" style={{ display: 'grid', gap: 4 }}>
                <div className="sf-row-actions" style={{ justifyContent: 'space-between', fontSize: '0.78rem', color: 'var(--muted)' }}>
                  <strong>{m.sender}</strong><span>{m.time}</span>
                </div>
                <span>{m.text}</span>
              </div>
            ))}
          </div>
          <form className="sf-form" onSubmit={handleSend}>
            <Textarea label="Message" value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Type a message..." />
            <Button size="small" type="submit"><Send size={14} aria-hidden="true" /> Send</Button>
          </form>
        </section>
      </div>
    </main>
  )
}

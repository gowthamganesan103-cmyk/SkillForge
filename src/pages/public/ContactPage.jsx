import { useState } from 'react'
import { CheckCircle2, Mail, MapPin, MessageSquare } from 'lucide-react'
import { Badge, Button, Input, Textarea } from '../../components/ui/index.jsx'
import { isValidEmail } from '../../utils/formatters.js'
import '../../styles/app-pages.css'

function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  function handleChange(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => ({ ...prev, [field]: '' }))
    setSubmitted(false)
  }

  function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = {}
    if (form.name.trim().length < 2) nextErrors.name = 'Enter your name.'
    if (!isValidEmail(form.email)) nextErrors.email = 'Enter a valid email address.'
    if (form.subject.trim().length < 3) nextErrors.subject = 'Enter a subject (at least 3 characters).'
    if (form.message.trim().length < 10) nextErrors.message = 'Enter a message (at least 10 characters).'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return
    setSubmitted(true)
    setForm({ name: '', email: '', subject: '', message: '' })
  }

  return (
    <main className="sf-page">
      <header className="sf-page-header">
        <div>
          <span className="sf-kicker">GET IN TOUCH</span>
          <h1>Contact SkillForge</h1>
          <p>Questions about courses, demos, or accessibility? Send a sample message below.</p>
        </div>
        <Badge variant="primary">DEMO FORM</Badge>
      </header>

      <div className="sf-grid-2">
        <section className="sf-card" aria-labelledby="contact-form-heading">
          <h2 id="contact-form-heading">Send a message</h2>
          {submitted && (
            <div className="sf-banner" role="status">
              <CheckCircle2 size={15} style={{ display: 'inline', marginRight: 6 }} aria-hidden="true" />
              Message recorded locally (demo only — no email was sent).
            </div>
          )}
          <form className="sf-form" noValidate onSubmit={handleSubmit}>
            <Input label="Full name" value={form.name} error={errors.name} onChange={(e) => handleChange('name', e.target.value)} />
            <Input label="Email address" type="email" value={form.email} error={errors.email} onChange={(e) => handleChange('email', e.target.value)} />
            <Input label="Subject" value={form.subject} error={errors.subject} onChange={(e) => handleChange('subject', e.target.value)} />
            <Textarea label="Message" value={form.message} error={errors.message} onChange={(e) => handleChange('message', e.target.value)} />
            <Button type="submit">Send message</Button>
          </form>
        </section>

        <aside className="sf-card">
          <h2>Sample contact details</h2>
          <p>All contact details on this demo page are illustrative placeholders.</p>
          <p style={{ display: 'flex', alignItems: 'center', gap: 8 }}><Mail size={16} aria-hidden="true" /> hello@skillforge.demo</p>
          <p style={{ display: 'flex', alignItems: 'center', gap: 8 }}><MessageSquare size={16} aria-hidden="true" /> Mon–Fri, 9:00 AM – 5:00 PM UTC</p>
          <p style={{ display: 'flex', alignItems: 'center', gap: 8 }}><MapPin size={16} aria-hidden="true" /> Remote-first learning workspace</p>
        </aside>
      </div>
    </main>
  )
}

export default ContactPage

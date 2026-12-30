import { useState } from 'react'
import { ArrowLeft, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge, Button, Card, Input } from '../../components/ui/index.jsx'
import { isValidEmail } from '../../utils/formatters.js'
import './auth-pages.css'

export function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    if (!isValidEmail(email)) {
      setError('Enter a valid email address.')
      return
    }
    setError('')
    setSent(true)
  }

  return (
    <main className="auth-page">
      <Card className="auth-card">
        <span className="auth-card__mark"><Sparkles size={20} /></span>
        <Badge variant="primary">DEMO FLOW</Badge>
        <h1>Forgot your password?</h1>
        <p className="auth-card__intro">Enter your email to simulate receiving a password reset link.</p>
        {sent ? (
          <div className="sf-banner" role="status">
            <CheckCircle2 size={15} style={{ display: 'inline', marginRight: 6 }} aria-hidden="true" />
            Demo reset link prepared for {email.trim()}. <Link to="/reset-password">Continue to reset UI</Link>
          </div>
        ) : (
          <form className="auth-form" noValidate onSubmit={handleSubmit}>
            <Input label="Email address" type="email" value={email} onChange={(e) => { setEmail(e.target.value); setError('') }} error={error} placeholder="you@example.com" />
            <Button className="auth-submit" type="submit">Send reset link <ArrowRight size={16} /></Button>
          </form>
        )}
        <p className="auth-switch"><Link to="/login"><ArrowLeft size={13} style={{ display: 'inline' }} aria-hidden="true" /> Back to sign in</Link></p>
      </Card>
    </main>
  )
}

export function ResetPasswordPage() {
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [errors, setErrors] = useState({})
  const [done, setDone] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = {}
    if (password.length < 8) nextErrors.password = 'Password must be at least 8 characters.'
    if (confirm !== password) nextErrors.confirm = 'Passwords do not match.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return
    setDone(true)
  }

  return (
    <main className="auth-page">
      <Card className="auth-card">
        <span className="auth-card__mark"><Sparkles size={20} /></span>
        <Badge variant="primary">DEMO FLOW</Badge>
        <h1>Reset password</h1>
        <p className="auth-card__intro">Choose a new demo password (not stored on any server).</p>
        {done ? (
          <div className="sf-banner" role="status">
            <CheckCircle2 size={15} style={{ display: 'inline', marginRight: 6 }} aria-hidden="true" />
            Demo password updated. <Link to="/login">Return to sign in</Link>
          </div>
        ) : (
          <form className="auth-form" noValidate onSubmit={handleSubmit}>
            <Input label="New password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} error={errors.password} />
            <Input label="Confirm new password" type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} error={errors.confirm} />
            <Button className="auth-submit" type="submit">Update password <ArrowRight size={16} /></Button>
          </form>
        )}
      </Card>
    </main>
  )
}

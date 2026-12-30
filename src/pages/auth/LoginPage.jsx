import { useState } from 'react'
import { ArrowRight, Sparkles } from 'lucide-react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { Badge, Button, Card, Input } from '../../components/ui/index.jsx'
import { useAuth } from '../../features/auth/useAuth.js'
import { getReturnTo } from './returnTo.js'
import './auth-pages.css'

function LoginPage() {
  const { user, loginDemo } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const [errors, setErrors] = useState({})

  if (user) return <Navigate to={getReturnTo(location.state)} replace />

  function handleSubmit(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const email = String(formData.get('email') || '').trim()
    const password = String(formData.get('password') || '')
    const nextErrors = {}

    if (!email) nextErrors.email = 'Enter an email address.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nextErrors.email = 'Enter a valid email address.'
    if (password.length < 8) nextErrors.password = 'Enter a demo password with at least 8 characters.'

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    loginDemo(email)
    navigate(getReturnTo(location.state), { replace: true })
  }

  return (
    <main className="auth-page">
      <Card className="auth-card">
        <span className="auth-card__mark"><Sparkles size={20} /></span>
        <Badge variant="primary">DEMO ACCOUNT</Badge>
        <h1>Welcome back</h1>
        <p className="auth-card__intro">Sign in to explore your sample learning dashboard.</p>
        <div className="auth-demo-note">Demo only: use any valid email and a password of 8 or more characters. No credentials are verified or sent anywhere.</div>
        <form className="auth-form" noValidate onSubmit={handleSubmit}>
          <Input
            label="Email address"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            required
            error={errors.email}
          />
          <Input
            label="Password"
            name="password"
            type="password"
            autoComplete="current-password"
            placeholder="At least 8 characters"
            required
            minLength={8}
            error={errors.password}
          />
          <Button className="auth-submit" type="submit">Sign in to demo <ArrowRight size={16} /></Button>
        </form>
        <p className="auth-switch">New to SkillForge? <Link to="/register">Create a demo account</Link></p>
      </Card>
    </main>
  )
}

export default LoginPage

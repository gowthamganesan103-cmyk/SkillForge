import { useState } from 'react'
import { ArrowRight, Sparkles } from 'lucide-react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { Badge, Button, Card, Input, Select } from '../../components/ui/index.jsx'
import { useAuth } from '../../features/auth/useAuth.js'
import { getReturnTo } from './returnTo.js'
import './auth-pages.css'

function RegisterPage() {
  const { user, loginDemo } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const [errors, setErrors] = useState({})
  const [role, setRole] = useState('student')

  if (user) return <Navigate to={getReturnTo(location.state)} replace />

  function handleSubmit(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const name = String(formData.get('name') || '').trim()
    const email = String(formData.get('email') || '').trim()
    const password = String(formData.get('password') || '')
    const confirmPassword = String(formData.get('confirmPassword') || '')
    const nextErrors = {}

    if (name.length < 2) nextErrors.name = 'Enter your name.'
    if (!email) nextErrors.email = 'Enter an email address.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nextErrors.email = 'Enter a valid email address.'
    if (password.length < 8) nextErrors.password = 'Choose a password with at least 8 characters.'
    if (confirmPassword !== password) nextErrors.confirmPassword = 'Passwords do not match.'

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    loginDemo(email, name, role)
    navigate(getReturnTo(location.state), { replace: true })
  }

  return (
    <main className="auth-page">
      <Card className="auth-card">
        <span className="auth-card__mark"><Sparkles size={20} /></span>
        <Badge variant="primary">DEMO ACCOUNT</Badge>
        <h1>Create your account</h1>
        <p className="auth-card__intro">Set up a local demo profile to explore SkillForge.</p>
        <div className="auth-demo-note">Demo only: your profile stays in this browser. No real account, email, or password is created.</div>
        <form className="auth-form" noValidate onSubmit={handleSubmit}>
          <Input label="Name" name="name" autoComplete="name" placeholder="Alex Morgan" required error={errors.name} />
          <Input label="Email address" name="email" type="email" autoComplete="email" placeholder="you@example.com" required error={errors.email} />
          <Input label="Password" name="password" type="password" autoComplete="new-password" placeholder="At least 8 characters" minLength={8} required error={errors.password} />
          <Input label="Confirm password" name="confirmPassword" type="password" autoComplete="new-password" placeholder="Re-enter your password" required error={errors.confirmPassword} />
          <Select
            label="Demo role"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            options={[
              { value: 'student', label: 'Student' },
              { value: 'instructor', label: 'Instructor' },
              { value: 'admin', label: 'Admin' },
            ]}
          />
          <Button className="auth-submit" type="submit">Create demo account <ArrowRight size={16} /></Button>
        </form>
        <p className="auth-switch">Already have a demo profile? <Link to="/login">Sign in</Link></p>
      </Card>
    </main>
  )
}

export default RegisterPage

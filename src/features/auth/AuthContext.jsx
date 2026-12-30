import { useMemo, useState } from 'react'
import { AuthContext } from './auth-context.js'

const ALLOWED_ROLES = ['student', 'instructor', 'admin']

function demoNameFromEmail(email) {
  const localPart = email.split('@')[0].replace(/[._-]+/g, ' ').trim()
  if (localPart.toLowerCase() === 'alex') return 'Alex Morgan'
  return localPart.replace(/\b\w/g, (character) => character.toUpperCase()) || 'Student'
}

function readDemoUser() {
  const email = localStorage.getItem('skillforge-demo-email')
  if (!email) return null
  const storedRole = localStorage.getItem('skillforge-demo-role')
  return {
    email,
    name: localStorage.getItem('skillforge-demo-name') || demoNameFromEmail(email),
    role: ALLOWED_ROLES.includes(storedRole) ? storedRole : 'student',
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readDemoUser)

  function loginDemo(email, name, role = 'student') {
    const normalizedEmail = email.trim()
    const safeRole = ALLOWED_ROLES.includes(role) ? role : 'student'
    const demoUser = {
      email: normalizedEmail,
      name: name?.trim() || demoNameFromEmail(normalizedEmail),
      role: safeRole,
    }
    localStorage.setItem('skillforge-demo-email', demoUser.email)
    localStorage.setItem('skillforge-demo-name', demoUser.name)
    localStorage.setItem('skillforge-demo-role', demoUser.role)
    setUser(demoUser)
  }

  function logoutDemo() {
    localStorage.removeItem('skillforge-demo-email')
    localStorage.removeItem('skillforge-demo-name')
    localStorage.removeItem('skillforge-demo-role')
    setUser(null)
  }

  const value = useMemo(() => ({ user, loginDemo, logoutDemo }), [user])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

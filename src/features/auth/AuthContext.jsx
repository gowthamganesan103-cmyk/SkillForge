import { useMemo, useState } from 'react'
import { AuthContext } from './auth-context.js'

function demoNameFromEmail(email) {
  const localPart = email.split('@')[0].replace(/[._-]+/g, ' ').trim()
  if (localPart.toLowerCase() === 'alex') return 'Alex Morgan'
  return localPart.replace(/\b\w/g, (character) => character.toUpperCase()) || 'Student'
}

function readDemoUser() {
  const email = localStorage.getItem('skillforge-demo-email')
  if (!email) return null
  return {
    email,
    name: localStorage.getItem('skillforge-demo-name') || demoNameFromEmail(email),
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readDemoUser)

  function loginDemo(email, name) {
    const normalizedEmail = email.trim()
    const demoUser = { email: normalizedEmail, name: name?.trim() || demoNameFromEmail(normalizedEmail) }
    localStorage.setItem('skillforge-demo-email', demoUser.email)
    localStorage.setItem('skillforge-demo-name', demoUser.name)
    setUser(demoUser)
  }

  function logoutDemo() {
    localStorage.removeItem('skillforge-demo-email')
    localStorage.removeItem('skillforge-demo-name')
    setUser(null)
  }

  const value = useMemo(() => ({ user, loginDemo, logoutDemo }), [user])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

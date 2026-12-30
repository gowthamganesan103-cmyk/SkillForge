import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { ArrowRight, LogOut, Sparkles } from 'lucide-react'
import ThemeToggle from '../ThemeToggle.jsx'
import { useAuth } from '../../features/auth/useAuth.js'
import './PublicLayout.css'

const currentYear = new Date().getFullYear()

function PublicLayout({ theme, onToggleTheme }) {
  const { user, logoutDemo } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logoutDemo()
    navigate('/')
  }

  return (
    <div className="public-layout">
      <a className="sr-only" href="#main-content">Skip to main content</a>
      <header className="public-header">
        <div className="public-header__inner">
          <Link className="public-brand" to="/" aria-label="SkillForge home">
            <span className="public-brand__mark"><Sparkles size={18} strokeWidth={2.4} /></span>
            <span>skillforge<span className="public-brand__period">.</span></span>
          </Link>
          <nav className="public-nav" aria-label="Public navigation">
            <NavLink end to="/" className={({ isActive }) => `public-nav__link${isActive ? ' is-active' : ''}`}>Home</NavLink>
            <NavLink to="/about" className={({ isActive }) => `public-nav__link${isActive ? ' is-active' : ''}`}>About</NavLink>
            <NavLink to="/features" className={({ isActive }) => `public-nav__link${isActive ? ' is-active' : ''}`}>Features</NavLink>
            <NavLink to="/courses" className={({ isActive }) => `public-nav__link${isActive ? ' is-active' : ''}`}>Courses</NavLink>
            <NavLink to="/contact" className={({ isActive }) => `public-nav__link${isActive ? ' is-active' : ''}`}>Contact</NavLink>
          </nav>
          <div className="public-header__actions">
            <ThemeToggle theme={theme} onToggleTheme={onToggleTheme} />
            {user ? (
              <>
                <Link className="public-dashboard-link" to="/dashboard">Student dashboard <ArrowRight size={15} /></Link>
                <button className="icon-button" type="button" onClick={handleLogout} aria-label="Log out of demo account"><LogOut size={17} /></button>
              </>
            ) : (
              <>
                <Link className="public-signin-link" to="/login">Sign in</Link>
                <Link className="public-dashboard-link" to="/register">Create account <ArrowRight size={15} /></Link>
              </>
            )}
          </div>
        </div>
      </header>
      <div id="main-content">
        <Outlet />
      </div>
      <footer className="public-footer">
        <Link className="public-brand public-brand--footer" to="/" aria-label="SkillForge home">
          <span className="public-brand__mark"><Sparkles size={16} strokeWidth={2.4} /></span>
          <span>skillforge<span className="public-brand__period">.</span></span>
        </Link>
        <p>Build skills with intention. <span>SkillForge is a frontend demo with sample learning data.</span></p>
        <nav aria-label="Footer navigation" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', fontSize: '0.8rem' }}>
          <Link to="/help">Help Center</Link>
          <Link to="/support">Support</Link>
          <Link to="/privacy">Privacy</Link>
          <Link to="/terms">Terms</Link>
        </nav>
        <span className="public-footer__copyright">© {currentYear} SkillForge demo</span>
      </footer>
    </div>
  )
}

export default PublicLayout

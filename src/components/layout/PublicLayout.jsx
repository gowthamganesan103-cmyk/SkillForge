import { Link, NavLink, Outlet } from 'react-router-dom'
import { ArrowRight, Sparkles } from 'lucide-react'
import ThemeToggle from '../ThemeToggle.jsx'
import './PublicLayout.css'

const currentYear = new Date().getFullYear()

function PublicLayout({ theme, onToggleTheme }) {
  return (
    <div className="public-layout">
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
          </nav>
          <div className="public-header__actions">
            <ThemeToggle theme={theme} onToggleTheme={onToggleTheme} />
            <Link className="public-dashboard-link" to="/dashboard">Student demo <ArrowRight size={15} /></Link>
          </div>
        </div>
      </header>
      <Outlet />
      <footer className="public-footer">
        <Link className="public-brand public-brand--footer" to="/" aria-label="SkillForge home">
          <span className="public-brand__mark"><Sparkles size={16} strokeWidth={2.4} /></span>
          <span>skillforge<span className="public-brand__period">.</span></span>
        </Link>
        <p>Build skills with intention. <span>SkillForge is a frontend demo with sample learning data.</span></p>
        <span className="public-footer__copyright">© {currentYear} SkillForge demo</span>
      </footer>
    </div>
  )
}

export default PublicLayout

import { useEffect, useState } from 'react'
import { Link, NavLink, Navigate, Route, Routes, useNavigate } from 'react-router-dom'
import {
  ArrowDownRight,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  CircleHelp,
  Clock3,
  Flame,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Search,
  Settings2,
  Sparkles,
  Target,
  TrendingUp,
} from 'lucide-react'
import ThemeToggle from './components/ThemeToggle.jsx'
import PublicLayout from './components/layout/PublicLayout.jsx'
import { AuthProvider } from './features/auth/AuthContext.jsx'
import { useAuth } from './features/auth/useAuth.js'
import RequireAuth from './features/auth/RequireAuth.jsx'
import AboutPage from './pages/public/AboutPage.jsx'
import FeaturesPage from './pages/public/FeaturesPage.jsx'
import LandingPage from './pages/public/LandingPage.jsx'
import LoginPage from './pages/auth/LoginPage.jsx'
import RegisterPage from './pages/auth/RegisterPage.jsx'
import { Avatar } from './components/ui/index.jsx'
import './App.css'

const courses = [
  {
    category: 'DESIGN',
    title: 'UI Design Fundamentals',
    instructor: 'Maya Chen',
    progress: 72,
    color: 'violet',
    initials: 'UI',
  },
  {
    category: 'DEVELOPMENT',
    title: 'Modern React from Scratch',
    instructor: 'Jordan Lee',
    progress: 38,
    color: 'blue',
    initials: 'RE',
  },
  {
    category: 'CAREER',
    title: 'The Product Designer’s Toolkit',
    instructor: 'Sam Rivera',
    progress: 15,
    color: 'orange',
    initials: 'PD',
  },
]

const weeklyActivity = [
  { day: 'M', height: 42 },
  { day: 'T', height: 68 },
  { day: 'W', height: 54 },
  { day: 'T', height: 88 },
  { day: 'F', height: 62 },
  { day: 'S', height: 34 },
  { day: 'S', height: 76 },
]

function Sidebar({ user }) {
  return (
    <aside className="sidebar" aria-label="Main navigation">
      <Link className="brand" to="/dashboard" aria-label="SkillForge dashboard">
        <span className="brand-mark"><Sparkles size={19} strokeWidth={2.4} /></span>
        <span>skillforge<span className="brand-period">.</span></span>
      </Link>

      <div className="workspace-label">WORKSPACE</div>
      <nav className="side-nav">
        <NavLink end to="/dashboard" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
          <LayoutDashboard size={18} />
          <span>Overview</span>
        </NavLink>
        <NavLink to="/courses" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
          <BookOpen size={18} />
          <span>Explore courses</span>
        </NavLink>
      </nav>

      <div className="sidebar-bottom">
        <div className="help-card">
          <span className="help-icon"><CircleHelp size={17} /></span>
          <div><strong>Need a hand?</strong><span>We’re here to help</span></div>
          <ArrowRight size={15} className="help-arrow" />
        </div>
        <div className="profile-switcher">
          <Avatar name={user?.name || 'Alex Morgan'} size="small" />
          <span className="profile-copy"><strong>{user?.name || 'Alex Morgan'}</strong><span>Demo student account</span></span>
        </div>
      </div>
    </aside>
  )
}

function Topbar({ theme, onToggleTheme, onLogout }) {
  return (
    <header className="topbar">
      <div className="breadcrumb"><span>Workspace</span><span className="breadcrumb-slash">/</span><strong>Overview</strong></div>
      <div className="topbar-actions">
        <Link className="search-box" to="/courses" aria-label="Browse courses">
          <Search size={16} aria-hidden="true" />
          <span>Browse courses...</span>
        </Link>
        <button className="icon-button" type="button" onClick={onLogout} aria-label="Log out of demo account">
          <LogOut size={17} />
        </button>
        <ThemeToggle theme={theme} onToggleTheme={onToggleTheme} />
      </div>
    </header>
  )
}

function StatCard({ label, value, detail, icon: Icon, tone, trend }) {
  return (
    <article className="stat-card">
      <div className={`stat-icon ${tone}`}><Icon size={19} /></div>
      <span className="stat-label">{label}</span>
      <div className="stat-value-row">
        <strong className="stat-value">{value}</strong>
        {trend && <span className="stat-trend"><TrendingUp size={13} />{trend}</span>}
      </div>
      <span className="stat-detail">{detail}</span>
    </article>
  )
}

function CourseCard({ course }) {
  return (
    <article className="course-card">
      <div className={`course-art ${course.color}`} aria-hidden="true">
        <span className="course-art-orbit" />
        <span className="course-art-initials">{course.initials}</span>
        <span className="course-art-tag">{course.category}</span>
      </div>
      <div className="course-content">
        <div className="course-title-row">
          <div><h3>{course.title}</h3><p>with {course.instructor}</p></div>
        </div>
        <div className="progress-meta"><span>Course progress</span><strong>{course.progress}%</strong></div>
        <div className="progress-track" role="progressbar" aria-label={`${course.title} progress`} aria-valuenow={course.progress} aria-valuemin="0" aria-valuemax="100">
          <span style={{ width: `${course.progress}%` }} />
        </div>
        <Link className="course-link" to="/courses">Continue learning <ArrowRight size={14} /></Link>
      </div>
    </article>
  )
}

function Dashboard({ user }) {
  const firstName = user?.name?.trim().split(/\s+/)[0] || 'Alex'

  return (
    <main className="main-content">
      <section className="welcome-row">
        <div>
          <div className="eyebrow"><span className="eyebrow-dot" /> YOUR LEARNING SPACE</div>
          <h1>Good morning, {firstName} <span className="wave" aria-hidden="true">✦</span></h1>
          <p className="welcome-copy">Small steps every day lead to big things. Let’s make today count.</p>
        </div>
        <Link className="primary-button" to="/courses"><BookOpen size={16} /> Explore courses</Link>
      </section>

      <section className="stats-grid" aria-label="Learning statistics">
        <StatCard label="Courses in progress" value="04" detail="2 courses updated this week" icon={BookOpen} tone="stat-violet" />
        <StatCard label="Learning hours" value="18.5h" detail="4.5h more than last week" icon={Clock3} tone="stat-blue" trend="+32%" />
        <StatCard label="Day streak" value="07 days" detail="You’re building a great habit" icon={Flame} tone="stat-orange" />
        <StatCard label="Skills mastered" value="12" detail={<><ArrowDownRight size={13} /> 3 skills added this month</>} icon={Target} tone="stat-green" />
      </section>

      <div className="content-grid">
        <section className="panel courses-panel" aria-labelledby="continue-heading">
          <div className="panel-heading">
            <div><span className="section-kicker">PICK UP WHERE YOU LEFT OFF</span><h2 id="continue-heading">Continue learning</h2></div>
            <Link className="text-link" to="/courses">View all <ArrowRight size={14} /></Link>
          </div>
          <div className="course-list">{courses.map((course) => <CourseCard key={course.title} course={course} />)}</div>
        </section>

        <aside className="right-column">
          <section className="panel activity-panel" aria-labelledby="activity-heading">
            <div className="panel-heading compact-heading">
              <div><span className="section-kicker">YOUR CONSISTENCY</span><h2 id="activity-heading">Weekly activity</h2></div>
              <span className="period-label">This week</span>
            </div>
            <div className="activity-total"><strong>6.4<span> hrs</span></strong><span className="activity-change"><TrendingUp size={13} /> 12% <span>vs last week</span></span></div>
            <div className="activity-chart" role="img" aria-label="Weekly learning hours: Monday through Sunday">
              {weeklyActivity.map(({ day, height }, index) => (
                <div className="activity-column" key={`${day}-${index}`}>
                  <div className="activity-bar-wrap"><span className={`activity-bar${index === 3 ? ' highlighted' : ''}`} style={{ height: `${height}%` }} /></div>
                  <span className="activity-day">{day}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="roadmap-card">
            <div className="roadmap-icon"><GraduationCap size={19} /></div>
            <span className="roadmap-label">YOUR NEXT MILESTONE</span>
            <h2>Product Designer</h2>
            <p>You’re 68% of the way through your learning path.</p>
            <div className="roadmap-progress"><span /></div>
            <div className="roadmap-footer"><span><CheckCircle2 size={14} /> 8 of 12 skills</span><Link to="/courses" aria-label="View your learning path"><ArrowRight size={16} /></Link></div>
          </section>

          <div className="demo-note"><Settings2 size={15} /><span>Demo dashboard · sample learning data</span></div>
        </aside>
      </div>
    </main>
  )
}

function CourseCatalog() {
  return (
    <main className="main-content catalog-page">
      <div className="eyebrow"><span className="eyebrow-dot" /> SKILLFORGE LIBRARY</div>
      <h1>Explore courses</h1>
      <p className="welcome-copy">Find your next skill to build. Course discovery is coming soon.</p>
      <div className="catalog-placeholder"><BookOpen size={26} /><h2>Your next chapter starts here</h2><p>We’re preparing a curated library of practical, expert-led courses.</p><Link className="text-link" to="/dashboard">Back to overview <ArrowRight size={14} /></Link></div>
    </main>
  )
}

function StudentLayout({ theme, onToggleTheme }) {
  const { user, logoutDemo } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logoutDemo()
    navigate('/login', { replace: true })
  }

  return (
    <div className={`app-shell theme-${theme}`}>
      <Sidebar user={user} />
      <div className="app-main">
        <Topbar theme={theme} onToggleTheme={onToggleTheme} onLogout={handleLogout} />
        <Dashboard user={user} />
      </div>
    </div>
  )
}

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('skillforge-theme') || 'light')

  useEffect(() => {
    localStorage.setItem('skillforge-theme', theme)
  }, [theme])

  function toggleTheme() {
    setTheme((currentTheme) => currentTheme === 'light' ? 'dark' : 'light')
  }

  return (
    <AuthProvider>
      <div className={`app-theme theme-${theme}`}>
        <Routes>
          <Route element={<PublicLayout theme={theme} onToggleTheme={toggleTheme} />}>
            <Route index element={<LandingPage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="features" element={<FeaturesPage />} />
            <Route path="courses" element={<CourseCatalog />} />
            <Route path="login" element={<LoginPage />} />
            <Route path="register" element={<RegisterPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
          <Route element={<RequireAuth />}>
            <Route
              path="/dashboard"
              element={<StudentLayout theme={theme} onToggleTheme={toggleTheme} />}
            />
          </Route>
        </Routes>
        <span className="sr-only">SkillForge is a learning platform demo. Authentication and course data are simulated.</span>
      </div>
    </AuthProvider>
  )
}

export default App

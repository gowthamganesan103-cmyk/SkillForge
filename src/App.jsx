import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, Route, Routes, useNavigate } from 'react-router-dom'
import {
  ArrowDownRight,
  ArrowRight,
  Award,
  Bell,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  CircleHelp,
  Clock3,
  Flame,
  GraduationCap,
  Heart,
  LayoutDashboard,
  LogOut,
  MessageSquare,
  Search,
  Settings2,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Trophy,
  User,
  Users,
} from 'lucide-react'
import ThemeToggle from './components/ThemeToggle.jsx'
import PublicLayout from './components/layout/PublicLayout.jsx'
import { AuthProvider } from './features/auth/AuthContext.jsx'
import { useAuth } from './features/auth/useAuth.js'
import RequireAuth from './features/auth/RequireAuth.jsx'
import { LearningProvider } from './features/learning/LearningContext.jsx'
import { useLearning } from './features/learning/useLearning.js'
import { Avatar, ToastProvider } from './components/ui/index.jsx'
import AboutPage from './pages/public/AboutPage.jsx'
import FeaturesPage from './pages/public/FeaturesPage.jsx'
import LandingPage from './pages/public/LandingPage.jsx'
import ContactPage from './pages/public/ContactPage.jsx'
import { PrivacyPage, TermsPage } from './pages/public/LegalPages.jsx'
import LoginPage from './pages/auth/LoginPage.jsx'
import RegisterPage from './pages/auth/RegisterPage.jsx'
import { ForgotPasswordPage, ResetPasswordPage } from './pages/auth/PasswordRecoveryPages.jsx'
import CourseCatalogPage from './pages/courses/CourseCatalogPage.jsx'
import CourseDetailsPage from './pages/courses/CourseDetailsPage.jsx'
import MyCoursesPage from './pages/courses/MyCoursesPage.jsx'
import WishlistPage from './pages/courses/WishlistPage.jsx'
import GlobalSearchPage from './pages/courses/GlobalSearchPage.jsx'
import CoursePlayerPage from './pages/learning/CoursePlayerPage.jsx'
import QuizPage from './pages/learning/QuizPage.jsx'
import CertificatesPage from './pages/learning/CertificatesPage.jsx'
import InstructorOverviewPage from './pages/instructor/InstructorOverviewPage.jsx'
import CourseEditorPage from './pages/instructor/CourseEditorPage.jsx'
import InstructorCoursesPage from './pages/instructor/InstructorCoursesPage.jsx'
import InstructorAnalyticsPage from './pages/instructor/InstructorAnalyticsPage.jsx'
import InstructorReviewsPage from './pages/instructor/InstructorReviewsPage.jsx'
import AdminOverviewPage from './pages/admin/AdminOverviewPage.jsx'
import AdminUsersPage from './pages/admin/AdminUsersPage.jsx'
import AdminCoursesPage from './pages/admin/AdminCoursesPage.jsx'
import AdminCategoriesPage from './pages/admin/AdminCategoriesPage.jsx'
import AdminAnalyticsLogsPage from './pages/admin/AdminAnalyticsLogsPage.jsx'
import ProfilePage from './pages/account/ProfilePage.jsx'
import SettingsPage from './pages/account/SettingsPage.jsx'
import NotificationsPage from './pages/account/NotificationsPage.jsx'
import { CommunityPage, MessagesPage } from './pages/community/CommunityPages.jsx'
import LeaderboardPage from './pages/community/LeaderboardPage.jsx'
import { HelpCenterPage, NotFoundPage, SupportPage } from './pages/support/SupportPages.jsx'
import './App.css'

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
  const { notifications } = useLearning()
  const unreadCount = notifications.filter((n) => !n.read).length
  const role = user?.role || 'student'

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
        <NavLink to="/my-courses" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
          <GraduationCap size={18} />
          <span>My courses</span>
        </NavLink>
        <NavLink to="/wishlist" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
          <Heart size={18} />
          <span>Wishlist</span>
        </NavLink>
        <NavLink to="/certificates" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
          <Award size={18} />
          <span>Certificates</span>
        </NavLink>
        <NavLink to="/community" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
          <MessageSquare size={18} />
          <span>Community</span>
        </NavLink>
        <NavLink to="/leaderboard" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
          <Trophy size={18} />
          <span>Leaderboard</span>
        </NavLink>
        <NavLink to="/notifications" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
          <Bell size={18} />
          <span>Notifications{unreadCount > 0 ? ` (${unreadCount})` : ''}</span>
        </NavLink>
        {(role === 'instructor' || role === 'admin') && (
          <NavLink to="/instructor" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
            <Users size={18} />
            <span>Instructor</span>
          </NavLink>
        )}
        {role === 'admin' && (
          <NavLink to="/admin" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
            <ShieldCheck size={18} />
            <span>Admin</span>
          </NavLink>
        )}
        <NavLink to="/profile" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
          <User size={18} />
          <span>Profile</span>
        </NavLink>
        <NavLink to="/settings" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
          <Settings2 size={18} />
          <span>Settings</span>
        </NavLink>
      </nav>

      <div className="sidebar-bottom">
        <Link className="help-card" to="/help">
          <span className="help-icon"><CircleHelp size={17} /></span>
          <div><strong>Need a hand?</strong><span>Visit help center</span></div>
          <ArrowRight size={15} className="help-arrow" />
        </Link>
        <div className="profile-switcher">
          <Avatar name={user?.name || 'Alex Morgan'} size="small" />
          <span className="profile-copy">
            <strong>{user?.name || 'Alex Morgan'}</strong>
            <span>Demo {role} account</span>
          </span>
        </div>
      </div>
    </aside>
  )
}

function Topbar({ theme, onToggleTheme, onLogout }) {
  return (
    <header className="topbar">
      <div className="breadcrumb"><span>Workspace</span><span className="breadcrumb-slash">/</span><strong>SkillForge</strong></div>
      <div className="topbar-actions">
        <Link className="search-box" to="/search" aria-label="Search SkillForge">
          <Search size={16} aria-hidden="true" />
          <span>Search platform...</span>
        </Link>
        <Link className="icon-button" to="/notifications" aria-label="View notifications">
          <Bell size={17} />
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

function CourseCard({ course, progress }) {
  return (
    <article className="course-card">
      <div className={`course-art ${course.color}`} aria-hidden="true">
        <span className="course-art-orbit" />
        <span className="course-art-initials">{course.initials}</span>
        <span className="course-art-tag">{course.category.toUpperCase()}</span>
      </div>
      <div className="course-content">
        <div className="course-title-row">
          <div><h3>{course.title}</h3><p>with {course.instructor}</p></div>
        </div>
        <div className="progress-meta"><span>Course progress</span><strong>{progress}%</strong></div>
        <div className="progress-track" role="progressbar" aria-label={`${course.title} progress`} aria-valuenow={progress} aria-valuemin="0" aria-valuemax="100">
          <span style={{ width: `${progress}%` }} />
        </div>
        <Link className="course-link" to={`/learn/${course.id}`}>Continue learning <ArrowRight size={14} /></Link>
      </div>
    </article>
  )
}

function Dashboard({ user }) {
  const { courses, enrollments, notifications, getProgress } = useLearning()
  const firstName = user?.name?.trim().split(/\s+/)[0] || 'Alex'
  const enrolledCourses = courses.filter((course) => Boolean(enrollments[course.id])).slice(0, 3)
  const upcomingDeadlines = enrolledCourses.filter((course) => course.deadline).slice(0, 3)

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
        <StatCard label="Courses in progress" value={String(enrolledCourses.length).padStart(2, '0')} detail="Active enrollments this session" icon={BookOpen} tone="stat-violet" />
        <StatCard label="Learning hours" value="18.5h" detail="4.5h more than last week" icon={Clock3} tone="stat-blue" trend="+32%" />
        <StatCard label="Day streak" value="07 days" detail="You’re building a great habit" icon={Flame} tone="stat-orange" />
        <StatCard label="Skills mastered" value="12" detail={<><ArrowDownRight size={13} /> 3 skills added this month</>} icon={Target} tone="stat-green" />
      </section>

      <div className="content-grid">
        <section className="panel courses-panel" aria-labelledby="continue-heading">
          <div className="panel-heading">
            <div><span className="section-kicker">PICK UP WHERE YOU LEFT OFF</span><h2 id="continue-heading">Continue learning</h2></div>
            <Link className="text-link" to="/my-courses">View all <ArrowRight size={14} /></Link>
          </div>
          <div className="course-list">
            {enrolledCourses.map((course) => (
              <CourseCard key={course.id} course={course} progress={getProgress(course.id)} />
            ))}
          </div>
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

          <section className="panel" aria-labelledby="deadlines-heading" style={{ display: 'grid', gap: '0.65rem', padding: '1.15rem' }}>
            <div className="panel-heading compact-heading">
              <div><span className="section-kicker">UPCOMING DEADLINES</span><h2 id="deadlines-heading">Due soon</h2></div>
            </div>
            {upcomingDeadlines.map((course) => (
              <Link className="sf-lesson-btn" key={course.id} to={`/learn/${course.id}/quiz`}>
                <span><CalendarDays size={13} style={{ display: 'inline', marginRight: 6 }} aria-hidden="true" />{course.title}</span>
                <span style={{ color: 'var(--muted)', fontSize: '0.75rem' }}>{course.deadline}</span>
              </Link>
            ))}
          </section>

          <section className="panel" aria-labelledby="recent-alerts-heading" style={{ display: 'grid', gap: '0.55rem', padding: '1.15rem' }}>
            <div className="panel-heading compact-heading">
              <div><span className="section-kicker">RECENT ACTIVITY</span><h2 id="recent-alerts-heading">Updates</h2></div>
              <Link className="text-link" to="/notifications">Inbox</Link>
            </div>
            {notifications.slice(0, 2).map((item) => (
              <div key={item.id} style={{ fontSize: '0.82rem', color: 'var(--muted-strong)' }}>
                <strong>{item.title}</strong> — {item.time}
              </div>
            ))}
          </section>

          <section className="roadmap-card">
            <div className="roadmap-icon"><GraduationCap size={19} /></div>
            <span className="roadmap-label">YOUR NEXT MILESTONE</span>
            <h2>Product Designer</h2>
            <p>You’re 68% of the way through your learning path.</p>
            <div className="roadmap-progress"><span /></div>
            <div className="roadmap-footer"><span><CheckCircle2 size={14} /> 8 of 12 skills</span><Link to="/certificates" aria-label="View your certificates"><ArrowRight size={16} /></Link></div>
          </section>

          <div className="demo-note"><Settings2 size={15} /><span>Demo dashboard · sample learning data</span></div>
        </aside>
      </div>
    </main>
  )
}

function WorkspaceShell({ theme, onToggleTheme }) {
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
        <Outlet />
      </div>
    </div>
  )
}

function DashboardRoute() {
  const { user } = useAuth()
  return <Dashboard user={user} />
}

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('skillforge-theme') || 'light')

  useEffect(() => {
    localStorage.setItem('skillforge-theme', theme)
  }, [theme])

  function toggleTheme() {
    setTheme((currentTheme) => (currentTheme === 'light' ? 'dark' : 'light'))
  }

  return (
    <AuthProvider>
      <LearningProvider>
        <ToastProvider>
          <div className={`app-theme theme-${theme}`}>
            <Routes>
              <Route element={<PublicLayout theme={theme} onToggleTheme={toggleTheme} />}>
                <Route index element={<LandingPage />} />
                <Route path="about" element={<AboutPage />} />
                <Route path="features" element={<FeaturesPage />} />
                <Route path="contact" element={<ContactPage />} />
                <Route path="privacy" element={<PrivacyPage />} />
                <Route path="terms" element={<TermsPage />} />
                <Route path="help" element={<HelpCenterPage />} />
                <Route path="support" element={<SupportPage />} />
                <Route path="courses" element={<CourseCatalogPage />} />
                <Route path="courses/:courseId" element={<CourseDetailsPage />} />
                <Route path="search" element={<GlobalSearchPage />} />
                <Route path="login" element={<LoginPage />} />
                <Route path="register" element={<RegisterPage />} />
                <Route path="forgot-password" element={<ForgotPasswordPage />} />
                <Route path="reset-password" element={<ResetPasswordPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Route>

              <Route element={<RequireAuth />}>
                <Route element={<WorkspaceShell theme={theme} onToggleTheme={toggleTheme} />}>
                  <Route path="/dashboard" element={<DashboardRoute />} />
                  <Route path="/my-courses" element={<MyCoursesPage />} />
                  <Route path="/wishlist" element={<WishlistPage />} />
                  <Route path="/learn/:courseId" element={<CoursePlayerPage />} />
                  <Route path="/learn/:courseId/quiz" element={<QuizPage />} />
                  <Route path="/certificates" element={<CertificatesPage />} />
                  <Route path="/profile" element={<ProfilePage />} />
                  <Route path="/settings" element={<SettingsPage theme={theme} onToggleTheme={toggleTheme} />} />
                  <Route path="/notifications" element={<NotificationsPage />} />
                  <Route path="/community" element={<CommunityPage />} />
                  <Route path="/messages" element={<MessagesPage />} />
                  <Route path="/leaderboard" element={<LeaderboardPage />} />
                </Route>
              </Route>

              <Route element={<RequireAuth allowedRoles={['instructor', 'admin']} />}>
                <Route element={<WorkspaceShell theme={theme} onToggleTheme={toggleTheme} />}>
                  <Route path="/instructor" element={<InstructorOverviewPage />} />
                  <Route path="/instructor/courses" element={<InstructorCoursesPage />} />
                  <Route path="/instructor/courses/new" element={<CourseEditorPage />} />
                  <Route path="/instructor/courses/:courseId/edit" element={<CourseEditorPage />} />
                  <Route path="/instructor/analytics" element={<InstructorAnalyticsPage />} />
                  <Route path="/instructor/reviews" element={<InstructorReviewsPage />} />
                </Route>
              </Route>

              <Route element={<RequireAuth allowedRoles={['admin']} />}>
                <Route element={<WorkspaceShell theme={theme} onToggleTheme={toggleTheme} />}>
                  <Route path="/admin" element={<AdminOverviewPage />} />
                  <Route path="/admin/users" element={<AdminUsersPage />} />
                  <Route path="/admin/courses" element={<AdminCoursesPage />} />
                  <Route path="/admin/categories" element={<AdminCategoriesPage />} />
                  <Route path="/admin/analytics" element={<AdminAnalyticsLogsPage />} />
                </Route>
              </Route>
            </Routes>
            <span className="sr-only">SkillForge is a learning platform demo. Authentication and course data are simulated.</span>
          </div>
        </ToastProvider>
      </LearningProvider>
    </AuthProvider>
  )
}

export default App

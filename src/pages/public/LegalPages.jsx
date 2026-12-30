import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { Badge } from '../../components/ui/index.jsx'
import '../../styles/app-pages.css'

export function PrivacyPage() {
  return (
    <main className="sf-page">
      <header className="sf-page-header">
        <div>
          <span className="sf-kicker">LEGAL · DEMO NOTICE</span>
          <h1>Privacy Policy</h1>
          <p>Last updated: December 2026</p>
        </div>
        <Badge variant="neutral">FRONTEND DEMO</Badge>
      </header>
      <article className="sf-card">
        <h2>Local browser storage only</h2>
        <p>SkillForge stores demo theme, session name/email, lesson notes, enrollments, and settings strictly in your browser’s localStorage. No personal information is transmitted to any external server.</p>
        <h2>Demo authentication disclaimer</h2>
        <p>Do not enter real passwords or sensitive personal information. Demo sign-in is provided solely to showcase role-based UI flows.</p>
        <h2>Clearing your data</h2>
        <p>You can clear all demo state at any time from Settings or by clearing this site’s local storage in your browser settings.</p>
        <Link className="text-link" to="/"><ArrowLeft size={14} aria-hidden="true" /> Back to home</Link>
      </article>
    </main>
  )
}

export function TermsPage() {
  return (
    <main className="sf-page">
      <header className="sf-page-header">
        <div>
          <span className="sf-kicker">LEGAL · DEMO NOTICE</span>
          <h1>Terms &amp; Conditions</h1>
          <p>Last updated: December 2026</p>
        </div>
        <Badge variant="neutral">FRONTEND DEMO</Badge>
      </header>
      <article className="sf-card">
        <h2>Illustrative content</h2>
        <p>All courses, pricing tiers, reviews, certificates, earnings metrics, and instructor profiles shown in SkillForge are sample data created for demonstration purposes.</p>
        <h2>No commercial transactions</h2>
        <p>Plan prices and enrollment buttons simulate an online learning workflow and do not process real payments or issue accredited certificates.</p>
        <Link className="text-link" to="/"><ArrowLeft size={14} aria-hidden="true" /> Back to home</Link>
      </article>
    </main>
  )
}

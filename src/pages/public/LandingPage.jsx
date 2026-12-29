import { ArrowRight, BookOpen, Check, Clock3, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge } from '../../components/ui/index.jsx'
import PublicFeatureGrid from './PublicFeatureGrid.jsx'
import './public-pages.css'

function LandingPage() {
  return (
    <main className="public-page">
      <section className="public-hero">
        <div className="public-hero__copy">
          <Badge variant="primary"><Sparkles size={13} /> A SKILL-LEARNING DEMO</Badge>
          <h1>Build skills that move your career <span>forward.</span></h1>
          <p>Find a practical next step, make time to learn, and see your progress come together. SkillForge is a frontend demo built to explore that experience.</p>
          <div className="public-hero__actions">
            <Link className="public-button public-button--primary" to="/courses">Explore courses <ArrowRight size={16} /></Link>
            <Link className="public-button public-button--quiet" to="/features">See how it works</Link>
          </div>
          <div className="public-hero__note"><Check size={15} /> Sample content only — no account or enrollment required</div>
        </div>
        <section className="public-preview" aria-labelledby="public-preview-heading">
          <div className="public-preview__top">
            <div><span className="public-preview__eyebrow">YOUR LEARNING SPACE</span><h2 id="public-preview-heading">A little progress, daily</h2></div>
            <span className="public-preview__spark"><Sparkles size={17} /></span>
          </div>
          <div className="public-preview__metric">
            <span className="public-preview__metric-icon"><Clock3 size={17} /></span>
            <div><strong>6.4 hours</strong><span>Sample time this week</span></div>
            <span className="public-preview__trend">+12%</span>
          </div>
          <div className="public-preview__course">
            <div className="public-preview__course-art">UI</div>
            <div className="public-preview__course-info">
              <span>DESIGN · SAMPLE COURSE</span>
              <strong>UI Design Fundamentals</strong>
              <div className="public-preview__progress"><span /></div>
            </div>
            <strong className="public-preview__percent">72%</strong>
          </div>
          <div className="public-preview__foot"><BookOpen size={14} /> Preview data is illustrative</div>
          <div className="public-preview__decoration public-preview__decoration--one" />
          <div className="public-preview__decoration public-preview__decoration--two" />
        </section>
      </section>

      <section className="public-section public-section--features">
        <div className="public-section__heading">
          <span className="public-eyebrow">A THOUGHTFUL PLACE TO START</span>
          <h2>Make your next step feel clear.</h2>
          <p>Explore a few of the learning experiences represented in this prototype.</p>
        </div>
        <PublicFeatureGrid />
      </section>

      <section className="public-cta">
        <div><span className="public-eyebrow">YOUR NEXT CHAPTER</span><h2>Curious what learning can look like?</h2><p>Take a look around the sample student dashboard.</p></div>
        <Link className="public-button public-button--light" to="/dashboard">Open student demo <ArrowRight size={16} /></Link>
      </section>
    </main>
  )
}

export default LandingPage

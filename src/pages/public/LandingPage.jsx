import { useState } from 'react'
import { ArrowRight, BookOpen, Check, ChevronDown, Clock3, Sparkles, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge } from '../../components/ui/index.jsx'
import { initialCategories, initialCourses } from '../../data/seedData.js'
import { formatDuration, formatPrice } from '../../utils/formatters.js'
import PublicFeatureGrid from './PublicFeatureGrid.jsx'
import './public-pages.css'
import './landing-extra.css'

const testimonials = [
  { name: 'Priya Nair', role: 'UX Engineer', quote: 'SkillForge helped me move from scattered tutorials to a structured design-systems portfolio in eight weeks.' },
  { name: 'Noah Bennett', role: 'Frontend Developer', quote: 'The built-in lesson notes and accessibility quizzes keep concepts sharp without juggling five different apps.' },
  { name: 'Sofia Patel', role: 'Product Analyst', quote: 'Seeing my weekly streak and next milestone made daily practice stick alongside full-time work.' },
]

const plans = [
  { name: 'Starter', price: '$0', period: '/forever', description: 'Explore the demo catalog and track personal goals.', features: ['Browse sample courses', 'Lesson notes & bookmarks', 'Light & dark themes'], featured: false },
  { name: 'Pro Learner', price: '$19', period: '/month', description: 'Structured paths, quizzes, and certificates (demo preview).', features: ['All course tracks', 'Quizzes & assignments', 'Completion certificates', 'Priority discussions'], featured: true },
  { name: 'Team', price: '$49', period: '/seat', description: 'Instructor tools, analytics, and admin controls (demo preview).', features: ['Instructor course builder', 'Admin approval queues', 'CSV reporting & logs', 'Dedicated workspace'], featured: false },
]

const faqs = [
  { q: 'Is SkillForge a real production LMS?', a: 'No. SkillForge is a frontend-only demonstration using sample data and browser localStorage. Do not enter real passwords or payment details.' },
  { q: 'Do I need an account to explore courses?', a: 'You can browse the public landing, features, about, and course catalog pages immediately. Sign in with any demo email to try dashboards.' },
  { q: 'Does dark mode persist across visits?', a: 'Yes. Your theme preference is stored locally in your browser so SkillForge opens the way you left it.' },
]

function LandingPage() {
  const [openFaq, setOpenFaq] = useState(0)
  const popularCourses = initialCourses.filter((course) => course.featured && course.status === 'Published').slice(0, 3)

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

      <section className="sf-landing-section" aria-labelledby="popular-courses-heading">
        <div className="public-section__heading">
          <span className="public-eyebrow">POPULAR COURSES</span>
          <h2 id="popular-courses-heading">Hands-on tracks built by practitioners.</h2>
        </div>
        <div className="sf-landing-grid">
          {popularCourses.map((course) => (
            <article className="sf-landing-card" key={course.id}>
              <Badge variant="primary">{course.category}</Badge>
              <h3>{course.title}</h3>
              <p>{course.subtitle}</p>
              <p style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem' }}>
                <Star size={14} aria-hidden="true" /> {course.rating} · {formatDuration(course.durationHours)} · <strong>{formatPrice(course.price)}</strong>
              </p>
              <Link className="text-link" to={`/courses/${course.id}`}>View course <ArrowRight size={14} /></Link>
            </article>
          ))}
        </div>
      </section>

      <section className="sf-landing-section" aria-labelledby="categories-heading">
        <div className="public-section__heading">
          <span className="public-eyebrow">LEARNING CATEGORIES</span>
          <h2 id="categories-heading">Choose the discipline you want to grow next.</h2>
        </div>
        <div className="sf-landing-grid">
          {initialCategories.map((cat) => (
            <article className="sf-landing-card" key={cat.id}>
              <h3>{cat.name}</h3>
              <p>{cat.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="sf-landing-section" aria-labelledby="testimonials-heading">
        <div className="public-section__heading">
          <span className="public-eyebrow">LEARNER STORIES (DEMO)</span>
          <h2 id="testimonials-heading">Built to support consistent progress.</h2>
        </div>
        <div className="sf-landing-grid">
          {testimonials.map((item) => (
            <article className="sf-landing-card" key={item.name}>
              <p>“{item.quote}”</p>
              <strong>{item.name}</strong>
              <span style={{ color: 'var(--muted)', fontSize: '0.8rem' }}>{item.role}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="sf-landing-section" aria-labelledby="pricing-heading">
        <div className="public-section__heading">
          <span className="public-eyebrow">TRANSPARENT PRICING (ILLUSTRATIVE)</span>
          <h2 id="pricing-heading">Simple plans for every learning goal.</h2>
        </div>
        <div className="sf-landing-grid">
          {plans.map((plan) => (
            <article className={`sf-pricing-card${plan.featured ? ' is-featured' : ''}`} key={plan.name}>
              <Badge variant={plan.featured ? 'primary' : 'neutral'}>{plan.name}</Badge>
              <div className="sf-price">{plan.price}<small>{plan.period}</small></div>
              <p>{plan.description}</p>
              <ul className="sf-feature-list">
                {plan.features.map((feat) => (
                  <li key={feat}><Check size={14} aria-hidden="true" /> {feat}</li>
                ))}
              </ul>
              <Link className="public-button public-button--primary" style={{ marginTop: 'auto' }} to="/register">
                Try demo <ArrowRight size={15} />
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="sf-landing-section" aria-labelledby="faq-heading">
        <div className="public-section__heading">
          <span className="public-eyebrow">FAQ</span>
          <h2 id="faq-heading">Common questions</h2>
        </div>
        <div className="sf-faq-list">
          {faqs.map((item, idx) => {
            const isOpen = openFaq === idx
            return (
              <div className="sf-faq-item" key={item.q}>
                <button
                  type="button"
                  className="sf-faq-trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                >
                  <span>{item.q}</span>
                  <ChevronDown size={17} aria-hidden="true" style={{ transform: isOpen ? 'rotate(180deg)' : 'none', transition: 'transform 150ms ease' }} />
                </button>
                {isOpen && <p className="sf-faq-answer">{item.a}</p>}
              </div>
            )
          })}
        </div>
      </section>

      <section className="public-cta">
        <div><span className="public-eyebrow">YOUR NEXT CHAPTER</span><h2>Curious what learning can look like?</h2><p>Take a look around the sample student dashboard.</p></div>
        <Link className="public-button public-button--light" to="/dashboard">Open student demo <ArrowRight size={16} /></Link>
      </section>
    </main>
  )
}

export default LandingPage

import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge } from '../../components/ui/index.jsx'
import PublicFeatureGrid from './PublicFeatureGrid.jsx'
import './public-pages.css'

function FeaturesPage() {
  return (
    <main className="public-page">
      <section className="public-page-hero public-page-hero--centered">
        <Badge variant="primary">WHAT YOU CAN EXPLORE</Badge>
        <h1>Tools for a more intentional learning journey.</h1>
        <p>Explore the sample experiences in the SkillForge prototype. Every course, statistic, and milestone shown is demo content.</p>
      </section>

      <section className="public-section public-section--features-page">
        <div className="public-section__heading">
          <span className="public-eyebrow">THE LEARNING TOOLKIT</span>
          <h2>Start with a goal. Keep your momentum.</h2>
        </div>
        <PublicFeatureGrid />
      </section>

      <section className="public-inline-cta">
        <div><h2>Ready to explore the prototype?</h2><p>Browse the sample catalog or open the student dashboard.</p></div>
        <div className="public-hero__actions">
          <Link className="public-button public-button--quiet" to="/courses">Browse courses</Link>
          <Link className="public-button public-button--primary" to="/dashboard">Student demo <ArrowRight size={16} /></Link>
        </div>
      </section>
    </main>
  )
}

export default FeaturesPage

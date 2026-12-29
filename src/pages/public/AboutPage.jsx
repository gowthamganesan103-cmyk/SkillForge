import { Compass, HeartHandshake, Lightbulb } from 'lucide-react'
import { Badge, Card } from '../../components/ui/index.jsx'
import './public-pages.css'

const principles = [
  {
    icon: Compass,
    title: 'Start with a direction',
    description: 'Choose a skill or goal that feels useful to you, then break it into approachable next steps.',
  },
  {
    icon: Lightbulb,
    title: 'Learn by doing',
    description: 'Build momentum through practical topics and a learning experience designed to stay focused.',
  },
  {
    icon: HeartHandshake,
    title: 'Progress at your pace',
    description: 'Make room for steady progress without treating learning as a race against someone else.',
  },
]

function AboutPage() {
  return (
    <main className="public-page public-page--narrow">
      <section className="public-page-hero">
        <Badge variant="primary">ABOUT THE PROJECT</Badge>
        <h1>Career growth begins with the skills you build.</h1>
        <p>SkillForge is a frontend-only concept for making skill development feel more focused, practical, and personal.</p>
      </section>

      <section className="public-about-note">
        <div className="public-about-note__mark"><Lightbulb size={22} /></div>
        <div>
          <span className="public-eyebrow">A DEMO, BUILT WITH INTENTION</span>
          <h2>Designed to make learning feel manageable.</h2>
          <p>This project shows how a learner might explore courses, follow a roadmap, and keep track of progress. Its content and activity are examples—not live course delivery, credentials, or learner results.</p>
        </div>
      </section>

      <section className="public-section public-section--principles">
        <div className="public-section__heading">
          <span className="public-eyebrow">OUR APPROACH</span>
          <h2>Three ideas behind the experience.</h2>
        </div>
        <div className="public-principles">
          {principles.map(({ icon: Icon, title, description }, index) => (
            <Card className="public-principle" key={title}>
              <span className="public-principle__number">0{index + 1}</span>
              <span className="public-feature-card__icon"><Icon size={20} /></span>
              <h3>{title}</h3>
              <p>{description}</p>
            </Card>
          ))}
        </div>
      </section>
    </main>
  )
}

export default AboutPage

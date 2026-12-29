import { Badge, Card } from '../../components/ui/index.jsx'
import { publicFeatures } from './publicContent.js'

function PublicFeatureGrid() {
  return (
    <div className="public-feature-grid">
      {publicFeatures.map(({ icon: Icon, title, description, tag }) => (
        <Card className="public-feature-card" key={title}>
          <span className="public-feature-card__icon"><Icon size={20} /></span>
          <Badge variant="primary">{tag}</Badge>
          <h3>{title}</h3>
          <p>{description}</p>
        </Card>
      ))}
    </div>
  )
}

export default PublicFeatureGrid

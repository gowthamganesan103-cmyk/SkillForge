import { useState } from 'react'
import { Search } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge, EmptyState, Input } from '../../components/ui/index.jsx'
import { helpArticles } from '../../data/seedData.js'
import { useLearning } from '../../features/learning/useLearning.js'
import { searchPlatform } from '../../utils/search.js'
import '../../styles/app-pages.css'

function GlobalSearchPage() {
  const { courses, discussions } = useLearning()
  const [query, setQuery] = useState('')
  const results = searchPlatform(query, { courses, discussions, helpArticles })
  const totalCount =
    results.courses.length +
    results.lessons.length +
    results.discussions.length +
    results.helpArticles.length

  return (
    <main className="sf-page">
      <header className="sf-page-header">
        <div>
          <span className="sf-kicker">DISCOVERY</span>
          <h1>Global search</h1>
          <p>Search courses, lessons, community discussions, and help center guides.</p>
        </div>
      </header>

      <div className="sf-card">
        <Input
          label="Search SkillForge"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Try 'React', 'dark mode', or 'SQL'..."
        />
      </div>

      {!query.trim() ? (
        <EmptyState
          icon={Search}
          title="Start typing to search"
          description="Find matching courses, individual lessons, community posts, and help documentation."
        />
      ) : totalCount === 0 ? (
        <EmptyState
          icon={Search}
          title="No results found"
          description={`Nothing matched "${query.trim()}". Try a different keyword.`}
        />
      ) : (
        <div className="sf-grid-2">
          {results.courses.length > 0 && (
            <section className="sf-card">
              <h2>Courses ({results.courses.length})</h2>
              {results.courses.map((course) => (
                <Link className="sf-lesson-btn" key={course.id} to={`/courses/${course.id}`}>
                  <span>{course.title}</span>
                  <Badge variant="primary">{course.category}</Badge>
                </Link>
              ))}
            </section>
          )}

          {results.lessons.length > 0 && (
            <section className="sf-card">
              <h2>Lessons ({results.lessons.length})</h2>
              {results.lessons.map((lesson) => (
                <Link className="sf-lesson-btn" key={`${lesson.courseId}-${lesson.id}`} to={`/learn/${lesson.courseId}`}>
                  <span>{lesson.title}</span>
                  <Badge variant="neutral">{lesson.courseTitle}</Badge>
                </Link>
              ))}
            </section>
          )}

          {results.discussions.length > 0 && (
            <section className="sf-card">
              <h2>Discussions ({results.discussions.length})</h2>
              {results.discussions.map((d) => (
                <Link className="sf-lesson-btn" key={d.id} to="/community">
                  <span>{d.title}</span>
                  <Badge variant="neutral">{d.category}</Badge>
                </Link>
              ))}
            </section>
          )}

          {results.helpArticles.length > 0 && (
            <section className="sf-card">
              <h2>Help articles ({results.helpArticles.length})</h2>
              {results.helpArticles.map((article) => (
                <Link className="sf-lesson-btn" key={article.id} to="/help">
                  <span>{article.title}</span>
                  <Badge variant="success">{article.category}</Badge>
                </Link>
              ))}
            </section>
          )}
        </div>
      )}
    </main>
  )
}

export default GlobalSearchPage

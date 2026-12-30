import { useState } from 'react'
import { ArrowRight, Bookmark, Heart, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge, Button, EmptyState, Tabs } from '../../components/ui/index.jsx'
import { useLearning } from '../../features/learning/useLearning.js'
import { formatPrice } from '../../utils/formatters.js'
import '../../styles/app-pages.css'

function WishlistPage() {
  const { courses, wishlist, bookmarks, enrollments, toggleWishlist, toggleBookmark, enrollInCourse } = useLearning()
  const [tab, setTab] = useState('wishlist')

  const wishlistedCourses = courses.filter((c) => wishlist.includes(c.id))
  const bookmarkedCourses = courses.filter((c) => bookmarks.includes(c.id))
  const items = tab === 'bookmarks' ? bookmarkedCourses : wishlistedCourses

  return (
    <main className="sf-page">
      <header className="sf-page-header">
        <div>
          <span className="sf-kicker">SAVED FOR LATER</span>
          <h1>Wishlist &amp; Bookmarks</h1>
          <p>Keep track of courses you plan to take next or revisit quickly.</p>
        </div>
        <Link className="ds-button ds-button--outline ds-button--small" to="/courses">Browse courses</Link>
      </header>

      <Tabs
        ariaLabel="Saved courses tabs"
        activeTab={tab}
        onChange={setTab}
        tabs={[
          { id: 'wishlist', label: 'Wishlist', count: wishlistedCourses.length },
          { id: 'bookmarks', label: 'Bookmarks', count: bookmarkedCourses.length },
        ]}
      />

      {items.length > 0 ? (
        <div className="sf-grid-auto">
          {items.map((course) => {
            const isEnrolled = Boolean(enrollments[course.id])
            return (
              <article className="sf-card" key={course.id}>
                <div className="sf-row-actions" style={{ justifyContent: 'space-between' }}>
                  <Badge variant="primary">{course.category}</Badge>
                  <strong>{formatPrice(course.price)}</strong>
                </div>
                <h2>{course.title}</h2>
                <p>{course.subtitle}</p>
                <div className="sf-row-actions" style={{ marginTop: 'auto' }}>
                  {isEnrolled ? (
                    <Link className="ds-button ds-button--primary ds-button--small" to={`/learn/${course.id}`}>
                      Open player <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                  ) : (
                    <Button size="small" onClick={() => enrollInCourse(course.id)}>Enroll now</Button>
                  )}
                  <Button
                    size="small"
                    variant="outline"
                    onClick={() => (tab === 'wishlist' ? toggleWishlist(course.id) : toggleBookmark(course.id))}
                  >
                    <Trash2 size={14} aria-hidden="true" /> Remove
                  </Button>
                </div>
              </article>
            )
          })}
        </div>
      ) : (
        <EmptyState
          icon={tab === 'wishlist' ? Heart : Bookmark}
          title={tab === 'wishlist' ? 'Your wishlist is empty' : 'No bookmarks saved'}
          description="Save courses while browsing the catalog to find them here later."
          action={<Link className="ds-button ds-button--primary ds-button--small" to="/courses">Explore courses</Link>}
        />
      )}
    </main>
  )
}

export default WishlistPage

import { Plus } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge, Button } from '../../components/ui/index.jsx'
import { useLearning } from '../../features/learning/useLearning.js'
import { formatPrice } from '../../utils/formatters.js'
import '../../styles/app-pages.css'

function InstructorCoursesPage() {
  const { courses, updateCourseStatus } = useLearning()

  return (
    <main className="sf-page">
      <header className="sf-page-header">
        <div>
          <span className="sf-kicker">INSTRUCTOR STUDIO</span>
          <h1>Manage courses</h1>
          <p>Edit course details, organize lessons, and control publishing status.</p>
        </div>
        <Link className="ds-button ds-button--primary ds-button--small" to="/instructor/courses/new">
          <Plus size={15} aria-hidden="true" /> New course
        </Link>
      </header>

      <div className="sf-table-wrap">
        <table className="sf-table" aria-label="Instructor courses">
          <thead>
            <tr>
              <th scope="col">Course</th>
              <th scope="col">Category</th>
              <th scope="col">Price</th>
              <th scope="col">Students</th>
              <th scope="col">Status</th>
              <th scope="col">Actions</th>
            </tr>
          </thead>
          <tbody>
            {courses.map((course) => (
              <tr key={course.id}>
                <td><strong>{course.title}</strong></td>
                <td>{course.category}</td>
                <td>{formatPrice(course.price)}</td>
                <td>{course.students || 0}</td>
                <td><Badge variant={course.status === 'Published' ? 'success' : 'warning'}>{course.status}</Badge></td>
                <td>
                  <div className="sf-row-actions">
                    <Link className="ds-button ds-button--outline ds-button--small" to={`/instructor/courses/${course.id}/edit`}>Edit</Link>
                    <Button
                      size="small"
                      variant="ghost"
                      onClick={() => updateCourseStatus(course.id, course.status === 'Published' ? 'Draft' : 'Published', 'Instructor')}
                    >
                      {course.status === 'Published' ? 'Unpublish' : 'Publish'}
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  )
}

export default InstructorCoursesPage

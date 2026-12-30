import { Badge, Button } from '../../components/ui/index.jsx'
import { useLearning } from '../../features/learning/useLearning.js'
import '../../styles/app-pages.css'

function AdminCoursesPage() {
  const { courses, updateCourseStatus } = useLearning()

  return (
    <main className="sf-page">
      <header className="sf-page-header">
        <div>
          <span className="sf-kicker">ADMIN CONSOLE</span>
          <h1>Course approvals</h1>
          <p>Review pending submissions, publish approved courses, or archive outdated content.</p>
        </div>
      </header>

      <div className="sf-table-wrap">
        <table className="sf-table" aria-label="Course moderation queue">
          <thead>
            <tr>
              <th scope="col">Course</th>
              <th scope="col">Instructor</th>
              <th scope="col">Category</th>
              <th scope="col">Status</th>
              <th scope="col">Actions</th>
            </tr>
          </thead>
          <tbody>
            {courses.map((course) => (
              <tr key={course.id}>
                <td><strong>{course.title}</strong></td>
                <td>{course.instructor}</td>
                <td>{course.category}</td>
                <td>
                  <Badge variant={course.status === 'Published' ? 'success' : course.status === 'Archived' ? 'danger' : 'warning'}>
                    {course.status}
                  </Badge>
                </td>
                <td>
                  <div className="sf-row-actions">
                    {course.status !== 'Published' && (
                      <Button size="small" onClick={() => updateCourseStatus(course.id, 'Published', 'Admin')}>Approve</Button>
                    )}
                    {course.status !== 'Archived' && (
                      <Button size="small" variant="outline" onClick={() => updateCourseStatus(course.id, 'Archived', 'Admin')}>Archive</Button>
                    )}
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

export default AdminCoursesPage

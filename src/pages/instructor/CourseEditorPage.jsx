import { useState } from 'react'
import { ArrowLeft, Plus, Trash2 } from 'lucide-react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Button, Input, Select, Textarea } from '../../components/ui/index.jsx'
import { useLearning } from '../../features/learning/useLearning.js'
import '../../styles/app-pages.css'

function CourseEditorPage() {
  const { courseId } = useParams()
  const navigate = useNavigate()
  const { courses, categories, saveCourse } = useLearning()
  const existing = courseId ? courses.find((c) => c.id === courseId) : null

  const [form, setForm] = useState({
    title: existing?.title || '',
    subtitle: existing?.subtitle || '',
    category: existing?.category || categories[0]?.name || 'Design',
    level: existing?.level || 'Beginner',
    price: existing?.price ?? 49,
    durationHours: existing?.durationHours ?? 6,
    description: existing?.description || '',
    status: existing?.status || 'Draft',
  })
  const [lessons, setLessons] = useState(
    existing?.lessons || [{ id: 'lesson-1', title: 'Introduction & goals', duration: '10 min', summary: 'Overview of the course.', resource: 'Syllabus.pdf' }],
  )
  const [errors, setErrors] = useState({})

  function handleAddLesson() {
    const nextIdx = lessons.length + 1
    setLessons((prev) => [
      ...prev,
      { id: `lesson-${Date.now()}`, title: `Lesson ${nextIdx}`, duration: '15 min', summary: 'Lesson summary.', resource: 'Notes.md' },
    ])
  }

  function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = {}
    if (form.title.trim().length < 3) nextErrors.title = 'Enter a course title (at least 3 characters).'
    if (form.subtitle.trim().length < 10) nextErrors.subtitle = 'Enter a short subtitle (at least 10 characters).'
    if (Number(form.price) < 0) nextErrors.price = 'Price cannot be negative.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    const id = existing?.id || form.title.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
    saveCourse({
      id,
      title: form.title.trim(),
      subtitle: form.subtitle.trim(),
      category: form.category,
      level: form.level,
      price: Number(form.price),
      durationHours: Number(form.durationHours) || 1,
      description: form.description.trim() || form.subtitle.trim(),
      status: form.status,
      instructor: existing?.instructor || 'Maya Chen',
      instructorRole: existing?.instructorRole || 'Instructor',
      initials: form.title.trim().slice(0, 2).toUpperCase(),
      color: existing?.color || 'violet',
      outcomes: existing?.outcomes || ['Apply core concepts through practical exercises'],
      lessons,
      quiz: existing?.quiz || [],
    })
    navigate('/instructor/courses')
  }

  return (
    <main className="sf-page">
      <header className="sf-page-header">
        <div>
          <span className="sf-kicker">COURSE BUILDER</span>
          <h1>{existing ? 'Edit course' : 'Create new course'}</h1>
          <p>Configure course metadata and organize lesson modules.</p>
        </div>
        <Link className="text-link" to="/instructor/courses"><ArrowLeft size={14} aria-hidden="true" /> Manage courses</Link>
      </header>

      <form className="sf-card sf-form" style={{ maxWidth: '48rem' }} noValidate onSubmit={handleSubmit}>
        <Input label="Course title" value={form.title} error={errors.title} onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))} />
        <Input label="Subtitle" value={form.subtitle} error={errors.subtitle} onChange={(e) => setForm((p) => ({ ...p, subtitle: e.target.value }))} />
        <div className="sf-grid-2">
          <Select label="Category" value={form.category} onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))} options={categories.map((c) => ({ value: c.name, label: c.name }))} />
          <Select label="Level" value={form.level} onChange={(e) => setForm((p) => ({ ...p, level: e.target.value }))} options={[{ value: 'Beginner', label: 'Beginner' }, { value: 'Intermediate', label: 'Intermediate' }, { value: 'Advanced', label: 'Advanced' }]} />
        </div>
        <div className="sf-grid-2">
          <Input label="Price (USD)" type="number" min="0" value={form.price} error={errors.price} onChange={(e) => setForm((p) => ({ ...p, price: e.target.value }))} />
          <Select label="Status" value={form.status} onChange={(e) => setForm((p) => ({ ...p, status: e.target.value }))} options={[{ value: 'Draft', label: 'Draft' }, { value: 'Pending Review', label: 'Submit for review' }, { value: 'Published', label: 'Published' }]} />
        </div>
        <Textarea label="Description" value={form.description} onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))} />

        <div className="sf-row-actions" style={{ justifyContent: 'space-between' }}>
          <h2 style={{ margin: 0 }}>Curriculum ({lessons.length})</h2>
          <Button type="button" size="small" variant="outline" onClick={handleAddLesson}><Plus size={14} aria-hidden="true" /> Add lesson</Button>
        </div>
        {lessons.map((lesson, idx) => (
          <div key={lesson.id} className="sf-row-actions" style={{ alignItems: 'flex-end' }}>
            <div style={{ flex: 1 }}>
              <Input
                label={`Lesson ${idx + 1} title`}
                value={lesson.title}
                onChange={(e) => setLessons((prev) => prev.map((item) => (item.id === lesson.id ? { ...item, title: e.target.value } : item)))}
              />
            </div>
            {lessons.length > 1 && (
              <Button type="button" size="small" variant="ghost" aria-label={`Remove lesson ${idx + 1}`} onClick={() => setLessons((prev) => prev.filter((item) => item.id !== lesson.id))}>
                <Trash2 size={15} aria-hidden="true" />
              </Button>
            )}
          </div>
        ))}

        <div className="sf-row-actions">
          <Button type="submit">{existing ? 'Save changes' : 'Create course'}</Button>
          <Link className="ds-button ds-button--outline" to="/instructor/courses">Cancel</Link>
        </div>
      </form>
    </main>
  )
}

export default CourseEditorPage

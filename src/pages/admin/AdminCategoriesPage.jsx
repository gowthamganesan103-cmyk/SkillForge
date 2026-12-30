import { useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { Button, Input } from '../../components/ui/index.jsx'
import { useLearning } from '../../features/learning/useLearning.js'
import '../../styles/app-pages.css'

function AdminCategoriesPage() {
  const { categories, addCategory, deleteCategory } = useLearning()
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [error, setError] = useState('')

  function handleAdd(event) {
    event.preventDefault()
    const trimmed = name.trim()
    if (trimmed.length < 2) {
      setError('Enter a category name (at least 2 characters).')
      return
    }
    if (categories.some((c) => c.name.toLowerCase() === trimmed.toLowerCase())) {
      setError('That category already exists.')
      return
    }
    addCategory({
      id: trimmed.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      name: trimmed,
      description: description.trim() || `${trimmed} courses and learning paths`,
      color: 'violet',
    })
    setName('')
    setDescription('')
    setError('')
  }

  return (
    <main className="sf-page">
      <header className="sf-page-header">
        <div>
          <span className="sf-kicker">ADMIN CONSOLE</span>
          <h1>Category management</h1>
          <p>Organize catalog disciplines and discovery filters.</p>
        </div>
      </header>

      <form className="sf-card sf-form" onSubmit={handleAdd}>
        <h2>Add category</h2>
        <div className="sf-grid-2">
          <Input label="Category name" value={name} error={error} onChange={(e) => { setName(e.target.value); setError('') }} placeholder="e.g. Cloud Engineering" />
          <Input label="Description" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Short summary" />
        </div>
        <Button size="small" type="submit"><Plus size={14} aria-hidden="true" /> Add category</Button>
      </form>

      <div className="sf-grid-auto">
        {categories.map((cat) => (
          <article className="sf-card" key={cat.id}>
            <div className="sf-row-actions" style={{ justifyContent: 'space-between' }}>
              <h3>{cat.name}</h3>
              <Button size="small" variant="ghost" aria-label={`Delete ${cat.name}`} onClick={() => deleteCategory(cat.id)}>
                <Trash2 size={15} aria-hidden="true" />
              </Button>
            </div>
            <p>{cat.description}</p>
          </article>
        ))}
      </div>
    </main>
  )
}

export default AdminCategoriesPage

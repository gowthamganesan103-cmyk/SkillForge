import { useState } from 'react'
import { Badge, Button, Input, Select } from '../../components/ui/index.jsx'
import { useLearning } from '../../features/learning/useLearning.js'
import '../../styles/app-pages.css'

function AdminUsersPage() {
  const { users, toggleUserStatus, updateUserRole } = useLearning()
  const [search, setSearch] = useState('')
  const [roleFilter, setRoleFilter] = useState('all')

  const filtered = users.filter((u) => {
    const matchText = `${u.name} ${u.email}`.toLowerCase().includes(search.trim().toLowerCase())
    const matchRole = roleFilter === 'all' || u.role === roleFilter
    return matchText && matchRole
  })

  return (
    <main className="sf-page">
      <header className="sf-page-header">
        <div>
          <span className="sf-kicker">ADMIN CONSOLE</span>
          <h1>User management</h1>
          <p>Manage student, instructor, and admin demo accounts.</p>
        </div>
      </header>

      <section className="sf-toolbar">
        <Input label="Search users" type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Name or email" />
        <Select
          label="Role"
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
          options={[
            { value: 'all', label: 'All roles' },
            { value: 'student', label: 'Students' },
            { value: 'instructor', label: 'Instructors' },
            { value: 'admin', label: 'Admins' },
          ]}
        />
      </section>

      <div className="sf-table-wrap">
        <table className="sf-table" aria-label="Platform users">
          <thead>
            <tr>
              <th scope="col">Name</th>
              <th scope="col">Email</th>
              <th scope="col">Role</th>
              <th scope="col">Status</th>
              <th scope="col">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((user) => (
              <tr key={user.id}>
                <td><strong>{user.name}</strong></td>
                <td>{user.email}</td>
                <td>
                  <select
                    aria-label={`Role for ${user.name}`}
                    className="ds-control ds-select"
                    style={{ minHeight: '2rem', width: 'auto' }}
                    value={user.role}
                    onChange={(e) => updateUserRole(user.id, e.target.value)}
                  >
                    <option value="student">student</option>
                    <option value="instructor">instructor</option>
                    <option value="admin">admin</option>
                  </select>
                </td>
                <td><Badge variant={user.status === 'Active' ? 'success' : 'danger'}>{user.status}</Badge></td>
                <td>
                  <Button size="small" variant="outline" onClick={() => toggleUserStatus(user.id)}>
                    {user.status === 'Active' ? 'Suspend' : 'Activate'}
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  )
}

export default AdminUsersPage

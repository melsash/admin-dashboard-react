import { useState, useEffect } from 'react'

const initialEmployees = [
  { id: 1,  name: 'Alice Johnson',  position: 'Frontend Dev',    department: 'Engineering', email: 'alice@company.com',   status: 'Active' },
  { id: 2,  name: 'Bob Smith',      position: 'Backend Dev',     department: 'Engineering', email: 'bob@company.com',     status: 'Active' },
  { id: 3,  name: 'Carol White',    position: 'UI/UX Designer',  department: 'Design',      email: 'carol@company.com',   status: 'Active' },
  { id: 4,  name: 'David Brown',    position: 'Product Manager', department: 'Management',  email: 'david@company.com',   status: 'Active' },
  { id: 5,  name: 'Eva Martinez',   position: 'Data Analyst',    department: 'Analytics',   email: 'eva@company.com',     status: 'Inactive' },
  { id: 6,  name: 'Frank Lee',      position: 'DevOps Engineer', department: 'Engineering', email: 'frank@company.com',   status: 'Active' },
  { id: 7,  name: 'Grace Kim',      position: 'QA Engineer',     department: 'Engineering', email: 'grace@company.com',   status: 'Active' },
  { id: 8,  name: 'Henry Wilson',   position: 'Sales Manager',   department: 'Sales',       email: 'henry@company.com',   status: 'Inactive' },
]

const empty = { name: '', position: '', department: 'Engineering', email: '', status: 'Active' }

const STORAGE_KEY = 'adminkit_employees'

const inp = {
  background: 'var(--surface2)', border: '1px solid var(--border)',
  borderRadius: 8, padding: '9px 12px', color: 'var(--text)',
  fontSize: 13, outline: 'none', width: '100%',
}

function Modal({ title, children, onClose }) {
  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: 24, minWidth: 360, maxWidth: 500, width: '90%' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
          <h3 style={{ fontSize: 15, fontWeight: 700 }}>{title}</h3>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'var(--text2)', fontSize: 18, cursor: 'pointer' }}>✕</button>
        </div>
        {children}
      </div>
    </div>
  )
}

const statusStyle = (status) => ({
  display: 'inline-block', padding: '3px 10px', borderRadius: 6, fontSize: 11, fontWeight: 700,
  background: status === 'Active' ? 'rgba(62,207,142,0.12)' : 'rgba(239,68,68,0.1)',
  color: status === 'Active' ? 'var(--green)' : '#f87171',
})

export default function Employees() {
  const [employees, setEmployees] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : initialEmployees
  })
  const [search, setSearch]       = useState('')
  const [showForm, setShowForm]   = useState(false)
  const [form, setForm]           = useState(empty)
  const [editId, setEditId]       = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)

  // Save to localStorage on every change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(employees))
  }, [employees])

  const filtered = employees.filter(e =>
    e.name.toLowerCase().includes(search.toLowerCase()) ||
    e.position.toLowerCase().includes(search.toLowerCase()) ||
    e.department.toLowerCase().includes(search.toLowerCase())
  )

  const openAdd  = () => { setForm(empty); setEditId(null); setShowForm(true) }
  const openEdit = (e) => { setForm({ name: e.name, position: e.position, department: e.department, email: e.email, status: e.status }); setEditId(e.id); setShowForm(true) }

  const handleSubmit = () => {
    if (!form.name || !form.position || !form.email) return
    if (editId) {
      setEmployees(prev => prev.map(e => e.id === editId ? { ...e, ...form } : e))
    } else {
      const newId = employees.length ? Math.max(...employees.map(e => e.id)) + 1 : 1
      setEmployees(prev => [...prev, { id: newId, ...form }])
    }
    setShowForm(false); setForm(empty); setEditId(null)
  }

  const confirmDelete = () => {
    setEmployees(prev => prev.filter(e => e.id !== deleteTarget.id))
    setDeleteTarget(null)
  }

  const td = { padding: '11px 14px', fontSize: 13, borderBottom: '1px solid var(--border)' }
  const th = { textAlign: 'left', padding: '10px 14px', fontSize: 11, fontWeight: 700, letterSpacing: 1, color: 'var(--text2)', textTransform: 'uppercase', borderBottom: '1px solid var(--border)' }

  return (
    <div style={{ color: 'var(--text)' }}>

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
        <h2 style={{ fontSize: 20, fontWeight: 800 }}>
          Employees <span style={{ fontSize: 14, color: 'var(--text2)', fontWeight: 400 }}>({filtered.length})</span>
        </h2>
        <div style={{ display: 'flex', gap: 10 }}>
          <input style={{ ...inp, width: 220 }} placeholder="🔍  Search by name..." value={search} onChange={e => setSearch(e.target.value)} />
          <button onClick={openAdd} style={{ background: 'var(--accent)', border: 'none', borderRadius: 8, padding: '9px 16px', color: '#fff', fontWeight: 700, fontSize: 13, cursor: 'pointer', whiteSpace: 'nowrap' }}>
            + Add Employee
          </button>
        </div>
      </div>

      {/* LocalStorage indicator */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16, padding: '8px 14px', background: 'rgba(62,207,142,0.06)', border: '1px solid rgba(62,207,142,0.15)', borderRadius: 8 }}>
        <span style={{ color: 'var(--green)', fontSize: 13 }}>💾</span>
        <span style={{ fontSize: 12, color: 'var(--text2)' }}>Data is saved in <strong style={{ color: 'var(--green)' }}>localStorage</strong> — persists after page reload</span>
      </div>

      {/* Form */}
      {showForm && (
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: 20, marginBottom: 20 }}>
          <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 16 }}>{editId ? '✏️ Edit Employee' : '➕ Add Employee'}</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 12 }}>
            <div>
              <div style={{ fontSize: 11, color: 'var(--text2)', marginBottom: 5, fontWeight: 600 }}>FULL NAME *</div>
              <input style={inp} placeholder="John Doe" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
            </div>
            <div>
              <div style={{ fontSize: 11, color: 'var(--text2)', marginBottom: 5, fontWeight: 600 }}>POSITION *</div>
              <input style={inp} placeholder="e.g. Frontend Dev" value={form.position} onChange={e => setForm(f => ({ ...f, position: e.target.value }))} />
            </div>
            <div>
              <div style={{ fontSize: 11, color: 'var(--text2)', marginBottom: 5, fontWeight: 600 }}>DEPARTMENT</div>
              <select style={{ ...inp, cursor: 'pointer' }} value={form.department} onChange={e => setForm(f => ({ ...f, department: e.target.value }))}>
                {['Engineering','Design','Management','Analytics','Sales','Marketing'].map(d => <option key={d}>{d}</option>)}
              </select>
            </div>
            <div>
              <div style={{ fontSize: 11, color: 'var(--text2)', marginBottom: 5, fontWeight: 600 }}>EMAIL *</div>
              <input style={inp} type="email" placeholder="email@company.com" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
            </div>
            <div>
              <div style={{ fontSize: 11, color: 'var(--text2)', marginBottom: 5, fontWeight: 600 }}>STATUS</div>
              <select style={{ ...inp, cursor: 'pointer' }} value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value }))}>
                <option>Active</option>
                <option>Inactive</option>
              </select>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button onClick={handleSubmit} style={{ background: 'var(--accent)', border: 'none', borderRadius: 8, padding: '9px 20px', color: '#fff', fontWeight: 700, fontSize: 13, cursor: 'pointer' }}>
              {editId ? 'Save Changes' : ' Add Employee'}
            </button>
            <button onClick={() => setShowForm(false)} style={{ background: 'transparent', border: '1px solid var(--border)', borderRadius: 8, padding: '9px 20px', color: 'var(--text2)', fontWeight: 600, fontSize: 13, cursor: 'pointer' }}>
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Table */}
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              {['ID','Name','Position','Department','Email','Status','Actions'].map(h => (
                <th key={h} style={th}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0
              ? <tr><td colSpan={7} style={{ padding: 40, textAlign: 'center', color: 'var(--text2)' }}>No employees found</td></tr>
              : filtered.map((e, i) => (
                <tr key={e.id} style={{ background: i % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.01)' }}>
                  <td style={{ ...td, color: 'var(--text2)', fontFamily: 'JetBrains Mono', fontSize: 12 }}>#{e.id}</td>
                  <td style={{ ...td, fontWeight: 600 }}>{e.name}</td>
                  <td style={{ ...td, color: 'var(--text2)' }}>{e.position}</td>
                  <td style={td}>
                    <span style={{ fontSize: 12, color: 'var(--accent)', background: 'rgba(79,142,247,0.08)', padding: '3px 8px', borderRadius: 5 }}>{e.department}</span>
                  </td>
                  <td style={{ ...td, color: 'var(--text2)', fontSize: 12 }}>{e.email}</td>
                  <td style={td}><span style={statusStyle(e.status)}>{e.status}</span></td>
                  <td style={td}>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button onClick={() => openEdit(e)} style={{ background: 'rgba(79,142,247,0.12)', border: '1px solid rgba(79,142,247,0.2)', color: 'var(--accent)', borderRadius: 6, padding: '4px 10px', fontSize: 12, cursor: 'pointer' }}>Edit</button>
                      <button onClick={() => setDeleteTarget(e)} style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', color: '#f87171', borderRadius: 6, padding: '4px 10px', fontSize: 12, cursor: 'pointer' }}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))
            }
          </tbody>
        </table>
      </div>

      {/* Delete Modal */}
      {deleteTarget && (
        <Modal title=" Delete Employee" onClose={() => setDeleteTarget(null)}>
          <p style={{ fontSize: 13, color: 'var(--text2)', marginBottom: 20, lineHeight: 1.6 }}>
            Are you sure you want to delete <strong style={{ color: 'var(--text)' }}>{deleteTarget.name}</strong>?
          </p>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
            <button onClick={() => setDeleteTarget(null)} style={{ background: 'transparent', border: '1px solid var(--border)', borderRadius: 8, padding: '9px 18px', color: 'var(--text2)', fontWeight: 600, fontSize: 13, cursor: 'pointer' }}>Cancel</button>
            <button onClick={confirmDelete} style={{ background: '#ef4444', border: 'none', borderRadius: 8, padding: '9px 18px', color: '#fff', fontWeight: 700, fontSize: 13, cursor: 'pointer' }}>Delete</button>
          </div>
        </Modal>
      )}
    </div>
  )
}
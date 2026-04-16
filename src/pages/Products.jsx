import { useState } from 'react'
import { useProductFilter } from '../hooks/useProductFilter'
import { useNotif } from '../context/NotifContext'
import { useActivity } from '../context/ActivityContext'

const initialProducts = [
  { id: 1,  name: 'Laptop Pro',     category: 'Electronics', price: 1299, stock: 45,  description: 'High-end laptop' },
  { id: 2,  name: 'Wireless Mouse', category: 'Electronics', price: 29,   stock: 120, description: 'Ergonomic mouse' },
  { id: 3,  name: 'Office Chair',   category: 'Furniture',   price: 349,  stock: 18,  description: 'Comfortable chair' },
  { id: 4,  name: 'Standing Desk',  category: 'Furniture',   price: 599,  stock: 12,  description: 'Adjustable desk' },
  { id: 5,  name: 'Notebook A5',    category: 'Stationery',  price: 8,    stock: 300, description: 'Lined notebook' },
  { id: 6,  name: 'Mechanical KB',  category: 'Electronics', price: 159,  stock: 67,  description: 'RGB keyboard' },
  { id: 7,  name: 'Monitor 27"',    category: 'Electronics', price: 449,  stock: 33,  description: '4K monitor' },
  { id: 8,  name: 'Desk Lamp',      category: 'Furniture',   price: 49,   stock: 85,  description: 'LED lamp' },
  { id: 9,  name: 'Pen Set',        category: 'Stationery',  price: 12,   stock: 200, description: 'Color pens' },
  { id: 10, name: 'USB-C Hub',      category: 'Electronics', price: 79,   stock: 55,  description: '7-in-1 hub' },
  { id: 11, name: 'Webcam HD',      category: 'Electronics', price: 89,   stock: 40,  description: '1080p webcam' },
  { id: 12, name: 'Bookshelf',      category: 'Furniture',   price: 199,  stock: 9,   description: '5-tier shelf' },
  { id: 13, name: 'Stapler',        category: 'Stationery',  price: 15,   stock: 150, description: 'Heavy duty' },
  { id: 14, name: 'Headphones',     category: 'Electronics', price: 249,  stock: 28,  description: 'Noise cancelling' },
  { id: 15, name: 'File Cabinet',   category: 'Furniture',   price: 279,  stock: 7,   description: '3-drawer cabinet' },
]

const PER_PAGE = 5
const empty = { name: '', category: 'Electronics', price: '', stock: '', description: '' }



const inp = {
  background: 'var(--surface2)', border: '1px solid var(--border)',
  borderRadius: 8, padding: '9px 12px', color: 'var(--text)',
  fontSize: 13, outline: 'none', width: '100%',
}

const catStyle = (cat) => ({
  display: 'inline-block', padding: '3px 10px', borderRadius: 6, fontSize: 11, fontWeight: 700,
  background: cat === 'Electronics' ? 'rgba(79,142,247,0.12)' : cat === 'Furniture' ? 'rgba(124,92,252,0.12)' : 'rgba(62,207,142,0.12)',
  color: cat === 'Electronics' ? 'var(--accent)' : cat === 'Furniture' ? 'var(--accent2)' : 'var(--green)',
})

function Modal({ title, children, onClose }) {
  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: 24, minWidth: 360, maxWidth: 480, width: '90%' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
          <h3 style={{ fontSize: 15, fontWeight: 700 }}>{title}</h3>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'var(--text2)', fontSize: 18, cursor: 'pointer' }}>✕</button>
        </div>
        {children}
      </div>
    </div>
  )
}

export default function Products() {
  const [products, setProducts]   = useState(initialProducts)
  const [showForm, setShowForm]   = useState(false)
  const { addNotif } = useNotif()
  const { addLog } = useActivity()
  const [form, setForm]           = useState(empty)
  const [editId, setEditId]       = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [page, setPage]           = useState(1)

  const {
    filtered, search, setSearch, sortBy, sortDir, handleSort,
    filterCategory, setFilterCategory,
    priceMin, setPriceMin, priceMax, setPriceMax,
    filterStock, setFilterStock, resetFilters
  } = useProductFilter(products)

  const totalPages = Math.ceil(filtered.length / PER_PAGE)
  const paginated  = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE)

  const openAdd  = () => { setForm(empty); setEditId(null); setShowForm(true) }
  const openEdit = (p) => { setForm({ name: p.name, category: p.category, price: p.price, stock: p.stock, description: p.description }); setEditId(p.id); setShowForm(true) }

  const handleSubmit = () => {
  if (!form.name || !form.price || !form.stock) return
  if (editId) {
    setProducts(prev => prev.map(p => p.id === editId ? { ...p, ...form, price: +form.price, stock: +form.stock } : p))
    addNotif(`Product "${form.name}" updated successfully`)
    addLog(`Edited product: ${form.name}`, 'success')
  } else {
    const newId = Math.max(...products.map(p => p.id)) + 1
    setProducts(prev => [...prev, { id: newId, ...form, price: +form.price, stock: +form.stock }])
    addNotif(`Product "${form.name}" added successfully`)
    addLog(`Added product: ${form.name}`, 'success')
  }
  setShowForm(false); setForm(empty); setEditId(null)
}

  const confirmDelete = () => {
  addNotif(`Product "${deleteTarget.name}" deleted`, 'error')
  addLog(`Deleted product: ${deleteTarget.name}`, 'error')
  setProducts(prev => prev.filter(p => p.id !== deleteTarget.id))
  setDeleteTarget(null)
}

  const exportCSV = () => {
  const headers = ['ID', 'Name', 'Category', 'Price', 'Stock', 'Description']
  const rows = products.map(p => [p.id, p.name, p.category, p.price, p.stock, p.description])
  const csv = [headers, ...rows].map(r => r.join(',')).join('\n')
  const blob = new Blob([csv], { type: 'text/csv' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url; a.download = 'products.csv'; a.click()
  URL.revokeObjectURL(url)
  addNotif('Products exported to CSV!')
  addLog('Exported products to CSV', 'info')
}

  const SortIcon = ({ field }) => (
    <span style={{ marginLeft: 4, opacity: sortBy === field ? 1 : 0.3 }}>
      {sortBy === field ? (sortDir === 'asc' ? '↑' : '↓') : '↕'}
    </span>
  )

  const td = { padding: '11px 14px', fontSize: 13, borderBottom: '1px solid var(--border)' }
  const th = { textAlign: 'left', padding: '10px 14px', fontSize: 11, fontWeight: 700, letterSpacing: 1, color: 'var(--text2)', textTransform: 'uppercase', borderBottom: '1px solid var(--border)', cursor: 'pointer', userSelect: 'none' }

  const activeFilters = [filterCategory !== 'All', priceMin !== '', priceMax !== '', filterStock !== 'All'].filter(Boolean).length

  return (
    <div style={{ color: 'var(--text)' }}>

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
        <h2 style={{ fontSize: 20, fontWeight: 800 }}>
          Products <span style={{ fontSize: 14, color: 'var(--text2)', fontWeight: 400 }}>({filtered.length})</span>
        </h2>
        <div style={{ display: 'flex', gap: 10 }}>
          <input style={{ ...inp, width: 200 }} placeholder="🔍  Search..." value={search} onChange={e => { setSearch(e.target.value); setPage(1) }} />
          <button onClick={openAdd} style={{ background: 'var(--accent)', border: 'none', borderRadius: 8, padding: '9px 16px', color: '#fff', fontWeight: 700, fontSize: 13, cursor: 'pointer', whiteSpace: 'nowrap' }}>
            + Add Product
          </button>
          <button onClick={exportCSV} style={{ background: 'rgba(62,207,142,0.12)', border: '1px solid rgba(62,207,142,0.2)', borderRadius: 8, padding: '9px 16px', color: 'var(--green)', fontWeight: 700, fontSize: 13, cursor: 'pointer', whiteSpace: 'nowrap' }}>
             Export CSV         
          </button>
        </div>
      </div>

      {/* Filter Panel */}
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: 16, marginBottom: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
          <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--text2)', letterSpacing: 1, textTransform: 'uppercase' }}>
            🔧 Advanced Filters {activeFilters > 0 && <span style={{ background: 'var(--accent)', color: '#fff', borderRadius: 10, padding: '1px 7px', fontSize: 10, marginLeft: 6 }}>{activeFilters}</span>}
          </span>
          {activeFilters > 0 && (
            <button onClick={() => { resetFilters(); setPage(1) }} style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', color: '#f87171', borderRadius: 6, padding: '4px 12px', fontSize: 12, cursor: 'pointer', fontWeight: 600 }}>
              ✕ Reset Filters
            </button>
          )}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
          <div>
            <div style={{ fontSize: 11, color: 'var(--text2)', marginBottom: 5, fontWeight: 600 }}>CATEGORY</div>
            <select style={{ ...inp, cursor: 'pointer' }} value={filterCategory} onChange={e => { setFilterCategory(e.target.value); setPage(1) }}>
              {['All','Electronics','Furniture','Stationery'].map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <div style={{ fontSize: 11, color: 'var(--text2)', marginBottom: 5, fontWeight: 600 }}>MIN PRICE ($)</div>
            <input style={inp} type="number" placeholder="0" value={priceMin} onChange={e => { setPriceMin(e.target.value); setPage(1) }} />
          </div>
          <div>
            <div style={{ fontSize: 11, color: 'var(--text2)', marginBottom: 5, fontWeight: 600 }}>MAX PRICE ($)</div>
            <input style={inp} type="number" placeholder="9999" value={priceMax} onChange={e => { setPriceMax(e.target.value); setPage(1) }} />
          </div>
          <div>
            <div style={{ fontSize: 11, color: 'var(--text2)', marginBottom: 5, fontWeight: 600 }}>STOCK STATUS</div>
            <select style={{ ...inp, cursor: 'pointer' }} value={filterStock} onChange={e => { setFilterStock(e.target.value); setPage(1) }}>
              {['All','In Stock','Low Stock','Out of Stock'].map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
        </div>
      </div>

      {/* Add/Edit Form */}
      {showForm && (
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: 20, marginBottom: 16 }}>
          <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 16 }}>{editId ? '✏️ Edit Product' : '➕ Add Product'}</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12, marginBottom: 12 }}>
            {[['Name','name','text','Product name'],['Price','price','number','0'],['Stock','stock','number','0']].map(([label,key,type,ph]) => (
              <div key={key}>
                <div style={{ fontSize: 11, color: 'var(--text2)', marginBottom: 5, fontWeight: 600 }}>{label.toUpperCase()} *</div>
                <input style={inp} type={type} placeholder={ph} value={form[key]} onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))} />
              </div>
            ))}
            <div>
              <div style={{ fontSize: 11, color: 'var(--text2)', marginBottom: 5, fontWeight: 600 }}>CATEGORY</div>
              <select style={{ ...inp, cursor: 'pointer' }} value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))}>
                {['Electronics','Furniture','Stationery'].map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div style={{ gridColumn: 'span 2' }}>
              <div style={{ fontSize: 11, color: 'var(--text2)', marginBottom: 5, fontWeight: 600 }}>DESCRIPTION</div>
              <input style={inp} placeholder="Short description..." value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} />
            </div>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button onClick={handleSubmit} style={{ background: 'var(--accent)', border: 'none', borderRadius: 8, padding: '9px 20px', color: '#fff', fontWeight: 700, fontSize: 13, cursor: 'pointer' }}>
              {editId ? ' Save Changes' : ' Add Product'}
            </button>
            <button onClick={() => setShowForm(false)} style={{ background: 'transparent', border: '1px solid var(--border)', borderRadius: 8, padding: '9px 20px', color: 'var(--text2)', fontWeight: 600, fontSize: 13, cursor: 'pointer' }}>Cancel</button>
          </div>
        </div>
      )}

      {/* Table */}
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              {[['id','ID'],['name','Name'],['category','Category'],['price','Price'],['stock','Stock']].map(([f,l]) => (
                <th key={f} style={th} onClick={() => handleSort(f)}>{l}<SortIcon field={f} /></th>
              ))}
              <th style={{ ...th, cursor: 'default' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginated.length === 0
              ? <tr><td colSpan={6} style={{ padding: 40, textAlign: 'center', color: 'var(--text2)' }}>No products found</td></tr>
              : paginated.map((p, i) => (
                <tr key={p.id} style={{ background: i % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.01)' }}>
                  <td style={{ ...td, color: 'var(--text2)', fontFamily: 'JetBrains Mono', fontSize: 12 }}>#{p.id}</td>
                  <td style={{ ...td, fontWeight: 600 }}>{p.name}</td>
                  <td style={td}><span style={catStyle(p.category)}>{p.category}</span></td>
                  <td style={{ ...td, fontFamily: 'JetBrains Mono', color: 'var(--green)' }}>${p.price}</td>
                  <td style={{ ...td, fontFamily: 'JetBrains Mono' }}>{p.stock}</td>
                  <td style={td}>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button onClick={() => openEdit(p)} style={{ background: 'rgba(79,142,247,0.12)', border: '1px solid rgba(79,142,247,0.2)', color: 'var(--accent)', borderRadius: 6, padding: '4px 10px', fontSize: 12, cursor: 'pointer' }}>Edit</button>
                      <button onClick={() => setDeleteTarget(p)} style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', color: '#f87171', borderRadius: 6, padding: '4px 10px', fontSize: 12, cursor: 'pointer' }}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))
            }
          </tbody>
        </table>

        {totalPages > 1 && (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px', borderTop: '1px solid var(--border)' }}>
            <span style={{ fontSize: 12, color: 'var(--text2)' }}>Page {page} of {totalPages} · {filtered.length} products</span>
            <div style={{ display: 'flex', gap: 6 }}>
              {[['«',1],['‹',page-1]].map(([label,target]) => (
                <button key={label} onClick={() => setPage(target)} disabled={page === 1} style={{ background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 6, padding: '5px 10px', color: page === 1 ? 'var(--text2)' : 'var(--text)', cursor: page === 1 ? 'default' : 'pointer', fontSize: 13 }}>{label}</button>
              ))}
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(n => (
                <button key={n} onClick={() => setPage(n)} style={{ background: page === n ? 'var(--accent)' : 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 6, padding: '5px 10px', color: page === n ? '#fff' : 'var(--text)', cursor: 'pointer', fontSize: 13, fontWeight: page === n ? 700 : 400 }}>{n}</button>
              ))}
              {[['›',page+1],['»',totalPages]].map(([label,target]) => (
                <button key={label} onClick={() => setPage(target)} disabled={page === totalPages} style={{ background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 6, padding: '5px 10px', color: page === totalPages ? 'var(--text2)' : 'var(--text)', cursor: page === totalPages ? 'default' : 'pointer', fontSize: 13 }}>{label}</button>
              ))}
            </div>
          </div>
        )}
      </div>

      {deleteTarget && (
        <Modal title=" Delete Product" onClose={() => setDeleteTarget(null)}>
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
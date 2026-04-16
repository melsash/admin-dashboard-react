import { useLocation } from 'react-router-dom'

const titles = {
  '/dashboard': 'Dashboard',
  '/products': 'Products',
  '/employees': 'Employees',
}

export default function Navbar() {
  const location = useLocation()
  const title = titles[location.pathname] || 'Admin'

  return (
    <div style={{
      background: 'var(--surface)', borderBottom: '1px solid var(--border)',
      padding: '0 24px', height: 56, display: 'flex',
      alignItems: 'center', justifyContent: 'space-between', flexShrink: 0
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <span style={{ fontSize: 12, color: 'var(--text2)' }}>AdminKit › <strong style={{ color: 'var(--text)' }}>{title}</strong></span>
        <span style={{ borderLeft: '1px solid var(--border)', paddingLeft: 12, fontSize: 15, fontWeight: 700 }}>{title}</span>
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        {['🔔', '🔍'].map(icon => (
          <button key={icon} style={{
            width: 34, height: 34, borderRadius: 8,
            border: '1px solid var(--border)', background: 'transparent',
            color: 'var(--text2)', cursor: 'pointer', fontSize: 15
          }}>{icon}</button>
        ))}
      </div>
    </div>
  )
}
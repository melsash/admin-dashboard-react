import { NavLink } from 'react-router-dom'

const navItems = [
  { path: '/dashboard', icon: '', label: 'Dashboard' },
  { path: '/products',  icon: '', label: 'Products' },
  { path: '/employees', icon: '', label: 'Employees' },
  { path: '/activity',  icon: '', label: 'Activity Log' },
]

export default function Sidebar() {
  return (
    <div style={{ width: '220px', background: 'var(--surface)', borderRight: '1px solid var(--border)', display: 'flex', flexDirection: 'column', flexShrink: 0 }}>
      <div style={{ padding: '22px 20px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div style={{ width: 32, height: 32, borderRadius: 8, background: 'linear-gradient(135deg, #4f8ef7, #7c5cfc)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>⚡</div>
        <div>
          <div style={{ fontFamily: 'JetBrains Mono', fontSize: 13, fontWeight: 700 }}>AdminKit</div>
          <div style={{ fontSize: 10, color: 'var(--text2)', fontFamily: 'JetBrains Mono', letterSpacing: 1 }}>ADMIN PANEL</div>
        </div>
      </div>
      <nav style={{ padding: '14px 10px', flex: 1 }}>
        <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: 2, color: 'var(--text2)', padding: '0 10px', marginBottom: 8, textTransform: 'uppercase' }}>Main</div>
        {navItems.map(item => (
          <NavLink key={item.path} to={item.path} style={({ isActive }) => ({
            display: 'flex', alignItems: 'center', gap: 10,
            padding: '9px 10px', borderRadius: 8, marginBottom: 2,
            fontSize: 13.5, fontWeight: 500, textDecoration: 'none',
            color: isActive ? 'var(--accent)' : 'var(--text2)',
            background: isActive ? 'rgba(79,142,247,0.12)' : 'transparent',
            border: isActive ? '1px solid rgba(79,142,247,0.2)' : '1px solid transparent',
          })}>
            <span style={{ fontSize: 16 }}>{item.icon}</span>
            {item.label}
          </NavLink>
        ))}
      </nav>
      <div style={{ padding: 14, borderTop: '1px solid var(--border)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px' }}>
          <div style={{ width: 32, height: 32, borderRadius: 8, background: 'linear-gradient(135deg, #7c5cfc, #4f8ef7)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>A</div>
          <div>
            <div style={{ fontSize: 12.5, fontWeight: 600 }}>Admin</div>
            <div style={{ fontSize: 11, color: 'var(--text2)' }}>Super Admin</div>
          </div>
        </div>
      </div>
    </div>
  )
}
import { createContext, useContext, useState, useCallback } from 'react'

const NotifContext = createContext()

export function NotifProvider({ children }) {
  const [notifications, setNotifications] = useState([])

  const addNotif = useCallback((message, type = 'success') => {
    const id = Date.now()
    setNotifications(prev => [...prev, { id, message, type }])
    setTimeout(() => setNotifications(prev => prev.filter(n => n.id !== id)), 3500)
  }, [])

  return (
    <NotifContext.Provider value={{ addNotif }}>
      {children}
      {/* Toast container */}
      <div style={{ position: 'fixed', bottom: 24, right: 24, display: 'flex', flexDirection: 'column', gap: 10, zIndex: 9999 }}>
        {notifications.map(n => (
          <div key={n.id} style={{
            background: n.type === 'success' ? 'rgba(62,207,142,0.15)' : n.type === 'error' ? 'rgba(239,68,68,0.15)' : 'rgba(79,142,247,0.15)',
            border: `1px solid ${n.type === 'success' ? 'rgba(62,207,142,0.3)' : n.type === 'error' ? 'rgba(239,68,68,0.3)' : 'rgba(79,142,247,0.3)'}`,
            borderRadius: 10, padding: '12px 18px', minWidth: 260, maxWidth: 360,
            color: n.type === 'success' ? '#3ecf8e' : n.type === 'error' ? '#f87171' : '#4f8ef7',
            fontSize: 13, fontWeight: 600,
            boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
            animation: 'slideIn 0.3s ease',
          }}>
            {n.type === 'success' ? '✅' : n.type === 'error' ? '❌' : ''} {n.message}
          </div>
        ))}
      </div>
      <style>{`@keyframes slideIn { from { opacity:0; transform:translateX(20px) } to { opacity:1; transform:translateX(0) } }`}</style>
    </NotifContext.Provider>
  )
}

export const useNotif = () => useContext(NotifContext)
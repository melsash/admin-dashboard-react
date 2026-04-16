import { createContext, useContext, useState, useCallback } from 'react'

const ActivityContext = createContext()

export function ActivityProvider({ children }) {
  const [logs, setLogs] = useState([
    { id: 1, action: 'System started', type: 'info', time: new Date().toISOString() }
  ])

  const addLog = useCallback((action, type = 'info') => {
    setLogs(prev => [{ id: Date.now(), action, type, time: new Date().toISOString() }, ...prev])
  }, [])

  return (
    <ActivityContext.Provider value={{ logs, addLog }}>
      {children}
    </ActivityContext.Provider>
  )
}

export const useActivity = () => useContext(ActivityContext)
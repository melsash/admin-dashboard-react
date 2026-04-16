import { Routes, Route, Navigate } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Navbar from './components/Navbar'
import Dashboard from './pages/Dashboard'
import Products from './pages/Products'
import Employees from './pages/Employees'
import ActivityLog from './pages/ActivityLog'

function App() {
  return (
    <div style={{ display: 'flex', height: '100vh', background: '#0d0f14' }}>
      <Sidebar />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <Navbar />
        <div style={{ flex: 1, overflowY: 'auto', padding: '28px' }}>
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/products" element={<Products />} />
            <Route path="/employees" element={<Employees />} />
            <Route path="/activity" element={<ActivityLog />} />
          </Routes>
        </div>
      </div>
    </div>
  )
}

export default App
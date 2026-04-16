import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import './App.css'
import { NotifProvider } from './context/NotifContext'
import { ActivityProvider } from './context/ActivityContext'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ActivityProvider>
        <NotifProvider>
          <App />
        </NotifProvider>
      </ActivityProvider>
    </BrowserRouter>
  </StrictMode>,
)
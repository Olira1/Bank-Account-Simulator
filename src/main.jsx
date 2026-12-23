import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import { BankProvider } from './context/BankContext.jsx'
import { ToastProvider } from './components/common/Toast.jsx'
import { seedDemoData } from './services/seedData.js'

// Seed demo data on first load
seedDemoData()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <BankProvider>
          <ToastProvider />
          <App />
        </BankProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
)

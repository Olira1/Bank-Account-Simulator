import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import { BankProvider } from './context/BankContext.jsx'
import { ToastProvider } from './components/common/Toast.jsx'
import { seedDemoData } from './services/seedData.js'
import { getAdmin, saveAdmin } from './services/storageService.js'

// Seed demo data on first ever load
seedDemoData()

// Ensure admin credentials always exist (safety net)
if (!getAdmin()) {
  saveAdmin({ email: 'admin@banksimulator.com', password: 'admin123', role: 'admin' })
}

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

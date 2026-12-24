import { Routes, Route, Navigate } from 'react-router-dom'
import ProtectedRoute from './routes/ProtectedRoute'
import AdminRoute from './routes/AdminRoute'
import PublicRoute from './routes/PublicRoute'

// Public pages
import LandingPage from './pages/public/LandingPage'
import LoginPage from './pages/public/LoginPage'
import RegisterPage from './pages/public/RegisterPage'

// Customer pages
import CustomerDashboard from './pages/customer/CustomerDashboard'
import DepositPage from './pages/customer/DepositPage'
import WithdrawPage from './pages/customer/WithdrawPage'
import TransferPage from './pages/customer/TransferPage'
import TransactionHistoryPage from './pages/customer/TransactionHistoryPage'
import ProfilePage from './pages/customer/ProfilePage'

// Admin pages
import AdminDashboard from './pages/admin/AdminDashboard'
import CustomersPage from './pages/admin/CustomersPage'
import AdminTransactionsPage from './pages/admin/AdminTransactionsPage'

export default function App() {
  return (
    <Routes>
      {/* Public — redirect to portal if already logged in */}
      <Route path="/"         element={<LandingPage />} />
      <Route path="/login"    element={<PublicRoute><LoginPage /></PublicRoute>} />
      <Route path="/register" element={<PublicRoute><RegisterPage /></PublicRoute>} />

      {/* Customer portal */}
      <Route path="/dashboard"   element={<ProtectedRoute><CustomerDashboard /></ProtectedRoute>} />
      <Route path="/deposit"     element={<ProtectedRoute><DepositPage /></ProtectedRoute>} />
      <Route path="/withdraw"    element={<ProtectedRoute><WithdrawPage /></ProtectedRoute>} />
      <Route path="/transfer"    element={<ProtectedRoute><TransferPage /></ProtectedRoute>} />
      <Route path="/transactions" element={<ProtectedRoute><TransactionHistoryPage /></ProtectedRoute>} />
      <Route path="/profile"     element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />

      {/* Admin portal */}
      <Route path="/admin"              element={<AdminRoute><AdminDashboard /></AdminRoute>} />
      <Route path="/admin/customers"    element={<AdminRoute><CustomersPage /></AdminRoute>} />
      <Route path="/admin/transactions" element={<AdminRoute><AdminTransactionsPage /></AdminRoute>} />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

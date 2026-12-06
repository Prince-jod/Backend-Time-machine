import { lazy, Suspense } from 'react'
import { Link, Navigate, Route, Routes } from 'react-router-dom'
import PublicLayout from './components/layout/PublicLayout'
import DashboardLayout from './components/layout/DashboardLayout'
import ProtectedRoute from './components/common/ProtectedRoute'
import { useAuth } from './context/AuthContext'

import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import ForgotPassword from './pages/ForgotPassword'
import ResetPassword from './pages/ResetPassword'
import AnalyzeLogs from './pages/AnalyzeLogs'
import InvestigationHistory from './pages/InvestigationHistory'
import InvestigationDetails from './pages/InvestigationDetails'
import Extension from './pages/Extension'
import Settings from './pages/Settings'

// The dashboard pulls in the chart library, so it loads only when needed.
const Dashboard = lazy(() => import('./pages/Dashboard'))

// Logged-in people do not need the login / register pages.
function GuestOnly({ children }) {
  const { isAuthenticated } = useAuth()
  return isAuthenticated ? <Navigate to="/dashboard" replace /> : children
}

function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="font-mono text-sm text-faint">404</p>
      <h1 className="mt-2 text-2xl font-semibold">This page does not exist</h1>
      <p className="mt-2 text-sm text-dim">The link may be broken or the page may have moved.</p>
      <Link to="/" className="btn btn-primary mt-6">Back to home</Link>
    </div>
  )
}

export default function App() {
  return (
    <Routes>
      {/* Public pages. The extension page never requires login. */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/extension" element={<Extension />} />
      </Route>

      <Route path="/login" element={<GuestOnly><Login /></GuestOnly>} />
      <Route path="/register" element={<GuestOnly><Register /></GuestOnly>} />
      <Route path="/forgot-password" element={<GuestOnly><ForgotPassword /></GuestOnly>} />
      <Route path="/reset-password" element={<GuestOnly><ResetPassword /></GuestOnly>} />

      {/* Private pages */}
      <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<Suspense fallback={<div className="skeleton h-64" />}><Dashboard /></Suspense>} />
          <Route path="/analyze" element={<AnalyzeLogs />} />
          <Route path="/investigations" element={<InvestigationHistory />} />
          <Route path="/investigations/:id" element={<InvestigationDetails />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

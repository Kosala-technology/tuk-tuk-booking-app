// src/routes/AppRoutes.jsx

// Import routing tools from react-router-dom
import { Routes, Route, Navigate } from 'react-router-dom'

// Import useAuth so we can check who is logged in
import { useAuth } from '../context/AuthContext'

// Import pages (we will create these files soon)
import LoginPage from '../pages/auth/LoginPage'
import RegisterPage from '../pages/auth/RegisterPage'

// ─── Placeholder pages (temporary until we build real ones) ───
// These are simple temporary components so the app doesn't crash
// We will replace them one by one as we build

function UserHome() {
  return <h1>User Home Page</h1>
}

function DriverDashboard() {
  return <h1>Driver Dashboard</h1>
}

function AdminDashboard() {
  return <h1>Admin Dashboard</h1>
}

function Unauthorized() {
  return <h1>Unauthorized - You cannot access this page</h1>
}

// ─── Protected Route Component ───
// This component GUARDS pages
// It checks: are you logged in? do you have the right role?

function ProtectedRoute({ children, allowedRoles }) {

  // Get the current logged-in user from our notice board
  const { user } = useAuth()

  // If nobody is logged in → send to login page
  if (!user) {
    return <Navigate to="/login" />
  }

  // If user's role is NOT in the allowed roles → send to unauthorized
  if (!allowedRoles.includes(user.role)) {
    return <Navigate to="/unauthorized" />
  }

  // If everything is fine → show the page
  return children
}

// ─── Main Routes ───
function AppRoutes() {
  return (
    <Routes>

      {/* Public routes - anyone can visit these */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/unauthorized" element={<Unauthorized />} />

      {/* User routes - only role:"user" can visit */}
      <Route
        path="/home"
        element={
          <ProtectedRoute allowedRoles={['user']}>
            <UserHome />
          </ProtectedRoute>
        }
      />

      {/* Driver routes - only role:"driver" can visit */}
      <Route
        path="/driver/dashboard"
        element={
          <ProtectedRoute allowedRoles={['driver']}>
            <DriverDashboard />
          </ProtectedRoute>
        }
      />

      {/* Admin routes - only role:"admin" can visit */}
      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />

      {/* Default route - if someone visits "/" send to login */}
      <Route path="/" element={<Navigate to="/login" />} />

    </Routes>
  )
}

export default AppRoutes
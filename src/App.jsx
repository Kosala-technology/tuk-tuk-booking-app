// src/App.jsx

// Import BrowserRouter - this enables routing in our entire app
import { BrowserRouter } from 'react-router-dom'

// Import AuthProvider - this enables login state in our entire app
import { AuthProvider } from './context/AuthContext'

// Import AppRoutes - this controls which page to show
import AppRoutes from './routes/AppRoutes'

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
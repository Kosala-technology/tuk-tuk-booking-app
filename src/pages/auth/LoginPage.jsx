// src/pages/auth/LoginPage.jsx

import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

function LoginPage() {

  // useState stores what the user types in the form
  // email starts as empty string ''
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  // useNavigate lets us redirect to another page
  const navigate = useNavigate()

  // useAuth gives us the login function from our notice board
  const { login } = useAuth()

  // This function runs when user clicks Login button
  const handleLogin = (e) => {

    // Prevents page from refreshing (default form behavior)
    e.preventDefault()

    // ── Fake users for testing (no database yet) ──
    // Later we will connect to a real backend
    const fakeUsers = [
      { id: 1, name: 'Admin User',  email: 'admin@ella.com',  password: '1234', role: 'admin'  },
      { id: 2, name: 'Driver User', email: 'driver@ella.com', password: '1234', role: 'driver' },
      { id: 3, name: 'Normal User', email: 'user@ella.com',   password: '1234', role: 'user'   },
    ]

    // Find a user that matches the entered email and password
    const foundUser = fakeUsers.find(
      (u) => u.email === email && u.password === password
    )

    // If no match found → show error message
    if (!foundUser) {
      setError('Invalid email or password!')
      return
    }

    // If match found → save user to AuthContext (notice board)
    login(foundUser)

    // Then redirect based on their role
    if (foundUser.role === 'admin') {
      navigate('/admin/dashboard')
    } else if (foundUser.role === 'driver') {
      navigate('/driver/dashboard')
    } else {
      navigate('/home')
    }
  }

  return (
    <div style={styles.container}>
      <div style={styles.box}>

        {/* App Title */}
        <h1 style={styles.title}>🛺 TukTuk Ella</h1>
        <p style={styles.subtitle}>Sign in to your account</p>

        {/* Show error message if login fails */}
        {error && <p style={styles.error}>{error}</p>}

        {/* Login Form */}
        <form onSubmit={handleLogin}>

          {/* Email Field */}
          <div style={styles.fieldGroup}>
            <label style={styles.label}>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              style={styles.input}
            />
          </div>

          {/* Password Field */}
          <div style={styles.fieldGroup}>
            <label style={styles.label}>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              style={styles.input}
            />
          </div>

          {/* Login Button */}
          <button type="submit" style={styles.button}>
            Login
          </button>

        </form>

        {/* Link to Register page */}
        <p style={styles.registerText}>
          Don't have an account?{' '}
          <a href="/register" style={styles.link}>Register here</a>
        </p>

      </div>
    </div>
  )
}

// ── Styles ──
const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh',
    backgroundColor: '#f0f4f8',
  },
  box: {
    backgroundColor: 'white',
    padding: '40px',
    borderRadius: '12px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
    width: '380px',
  },
  title: {
    textAlign: 'center',
    color: '#f4a61d',
    marginBottom: '8px',
  },
  subtitle: {
    textAlign: 'center',
    color: '#666',
    marginBottom: '24px',
  },
  error: {
    color: 'red',
    marginBottom: '12px',
    textAlign: 'center',
  },
  fieldGroup: {
    marginBottom: '16px',
  },
  label: {
    display: 'block',
    marginBottom: '6px',
    color: '#333',
    fontWeight: 'bold',
  },
  input: {
    width: '100%',
    padding: '10px',
    borderRadius: '8px',
    border: '1px solid #ccc',
    fontSize: '14px',
    boxSizing: 'border-box',
  },
  button: {
    width: '100%',
    padding: '12px',
    backgroundColor: '#f4a61d',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '16px',
    cursor: 'pointer',
    marginTop: '8px',
  },
  registerText: {
    textAlign: 'center',
    marginTop: '20px',
    color: '#666',
  },
  link: {
    color: '#f4a61d',
    textDecoration: 'none',
    fontWeight: 'bold',
  },
}

export default LoginPage
// src/pages/auth/RegisterPage.jsx

import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function RegisterPage() {

  // Store what user types in each field
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  // For redirecting after register
  const navigate = useNavigate()

  // Runs when user clicks Register button
  const handleRegister = (e) => {

    // Stop page from refreshing
    e.preventDefault()

    // Check if any field is empty
    if (!name || !email || !password || !confirmPassword) {
      setError('Please fill in all fields!')
      return
    }

    // Check if passwords match
    if (password !== confirmPassword) {
      setError('Passwords do not match!')
      return
    }

    // Check password length
    if (password.length < 4) {
      setError('Password must be at least 4 characters!')
      return
    }

    // If all good → show success message
    // Later we will save this to a real database
    setError('')
    setSuccess('Account created successfully! Redirecting to login...')

    // Wait 2 seconds then go to login page
    setTimeout(() => {
      navigate('/login')
    }, 2000)
  }

  return (
    <div style={styles.container}>
      <div style={styles.box}>

        {/* Title */}
        <h1 style={styles.title}>🛺 TukTuk Ella</h1>
        <p style={styles.subtitle}>Create your account</p>

        {/* Error message */}
        {error && <p style={styles.error}>{error}</p>}

        {/* Success message */}
        {success && <p style={styles.success}>{success}</p>}

        {/* Register Form */}
        <form onSubmit={handleRegister}>

          {/* Name Field */}
          <div style={styles.fieldGroup}>
            <label style={styles.label}>Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your full name"
              style={styles.input}
            />
          </div>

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
              placeholder="Create a password"
              style={styles.input}
            />
          </div>

          {/* Confirm Password Field */}
          <div style={styles.fieldGroup}>
            <label style={styles.label}>Confirm Password</label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Repeat your password"
              style={styles.input}
            />
          </div>

          {/* Register Button */}
          <button type="submit" style={styles.button}>
            Create Account
          </button>

        </form>

        {/* Link back to Login */}
        <p style={styles.loginText}>
          Already have an account?{' '}
          <a href="/login" style={styles.link}>Login here</a>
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
  success: {
    color: 'green',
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
  loginText: {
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

export default RegisterPage
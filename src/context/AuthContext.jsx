import { createContext, useState, useContext } from 'react'

const AuthContext = createContext()


function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const login = (userData) => {
    setUser(userData)
  }
  const logout = () => {
    setUser(null)
  }
  const value = {
    user,       
    login,      
    logout      
  }
  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}
function useAuth() {
  return useContext(AuthContext)
}


export { AuthProvider, useAuth }
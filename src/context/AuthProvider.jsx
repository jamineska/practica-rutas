import { useState } from 'react'
import { AuthContext } from './AuthContext.js'

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)

  const login = (userData = { name: 'Usuario Admin', role: 'admin' }) => {
    setUser(userData)
  }

   const register = () => {
    // Pendiente de implementar
  }

  const logout = () => {
    setUser(null)
     localStorage.removeItem('user')
  }

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
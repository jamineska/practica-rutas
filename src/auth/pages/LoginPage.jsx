
import { useContext } from 'react'
import { useNavigate } from 'react-router'
import { AuthContext } from '../../context/AuthContext.js'

export const LoginPage = () => {
  const { login } = useContext(AuthContext)
  const navigate = useNavigate()

  const handleLogin = () => {
    login({ name: 'Usuario Admin', role: 'admin' })
    navigate('/dashboard', { replace: true })
  }

  return (
    <div>
      <h2>Iniciar Sesión</h2>
      <button onClick={handleLogin}>Entrar como Admin</button>
    </div>
  )
}


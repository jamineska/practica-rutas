import { useContext } from 'react'
import { NavLink, useNavigate } from 'react-router'
import { AuthContext } from '../../context/AuthContext.js'
import './NavBar.css'

export const NavBar = () => {
  const { isAuthenticated, logout } = useContext(AuthContext)
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login', { replace: true })
  }

  //Función reutilizable para el condicional de className
  const linkClass = ({ isActive }) => (isActive ? 'active' : '') 
  return (
    <nav className='navbar'>
      {/*Enlaces Públicos */}
      <ul>
        <li><NavLink to='/' className={linkClass}>Inicio</NavLink></li>
        <li><NavLink to='/productos' className={linkClass}>Productos</NavLink></li>
        <li><NavLink to='/productos/ofertas' className={linkClass}>Ofertas</NavLink></li>
        <li><NavLink to='/ajuste' className={linkClass}>Ajustes</NavLink></li>

        {/*Enlaces Privados*/}

        <li><NavLink to='/dashboard' className={linkClass}>Dashboard</NavLink></li>
        <li><NavLink to='/profile' className={linkClass}>Perfil</NavLink></li>
        <li><NavLink to='/settings' className={linkClass}>Ajustes</NavLink></li>

        {/* Control de Sesión */}
        {!isAuthenticated ? (
          <>
            <li><NavLink to="/login" className={linkClass}>Login</NavLink></li>
            <li><NavLink to="/registro" className={linkClass}>Registro</NavLink></li>
          </>
        ) : (
          <li><button onClick={handleLogout}>Cerrar Sesión</button></li>
        )}
      </ul>
    </nav>
  )
}

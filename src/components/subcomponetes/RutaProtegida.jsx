import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../../context/useAuth.js'

export default function RutaProtegida({ role, children }) {
  const { isAuthenticated, role: currentRole } = useAuth()
  if (isAuthenticated && currentRole === role) return children || <Outlet />
  return <Navigate to={role === 'admin' ? '/admin/login' : '/cliente/acceso'} replace />
}

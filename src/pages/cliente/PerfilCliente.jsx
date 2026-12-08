import { Link, useLoaderData, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/useAuth.js'

export default function PerfilCliente() {
  const { user } = useLoaderData()
  const { signOut } = useAuth()
  const navigate = useNavigate()

  const logout = () => {
    signOut()
    navigate('/', { replace: true })
  }

  return (
    <div className="container py-5">
      <section className="card border-0 shadow-sm mx-auto login-card">
        <div className="card-body p-4 p-md-5">
          <span className="badge rounded-pill text-bg-danger mb-3">CLIENTE</span>
          <h1 className="h3">Mi cuenta</h1>
          <p className="text-secondary">{user.name}</p>
          <p>{user.email}</p>
          <div className="d-flex flex-wrap gap-2 mt-4">
            <Link className="btn btn-danger" to="/reservas/nueva">Hacer una reserva</Link>
            <button className="btn btn-outline-secondary" type="button" onClick={logout}>Cerrar sesión</button>
          </div>
        </div>
      </section>
    </div>
  )
}

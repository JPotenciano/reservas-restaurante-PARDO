import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/useAuth.js'
import { getApiErrorMessage } from '../../services/api.js'
import { authService } from '../../services/reservasService.js'

export default function Login() {
  const [email, setEmail] = useState('admin@example.com')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const { signIn: authenticate } = useAuth()

  const signIn = async (event) => {
    event.preventDefault()
    try {
      const data = await authService.login(email, password)
      if (data.user.role !== 'admin') {
        setError('Esta cuenta no tiene permisos administrativos.')
        return
      }
      authenticate(data)
      navigate('/admin', { replace: true })
    } catch (error) {
      setPassword('')
      setError(getApiErrorMessage(error, 'No se pudo iniciar sesión.'))
    }
  }

  return (
    <div className="min-vh-100 bg-light d-flex align-items-center py-5">
      <div className="container">
        <div className="card border-0 shadow-sm mx-auto login-card">
          <div className="card-body p-4 p-md-5">
            <Link to="/" className="text-decoration-none text-danger fw-bold">← PARDO</Link>
            <h1 className="h3 mt-4">Acceso administrativo</h1>
            <p className="text-secondary">Ingresa para gestionar las reservas del restaurante.</p>
            <form onSubmit={signIn}>
              <label className="form-label" htmlFor="email">Correo</label>
              <input className="form-control mb-3" id="email" type="email" value={email} onChange={(event) => { setEmail(event.target.value); setError('') }} required />
              <label className="form-label" htmlFor="password">Contraseña</label>
              <input className="form-control form-control-lg" id="password" type="password" value={password} onChange={(event) => { setPassword(event.target.value); setError('') }} required />
              {error && <div className="alert alert-danger mt-3 mb-0" role="alert">{error}</div>}
              <button className="btn btn-dark btn-lg w-100 mt-4" type="submit">Ingresar al panel</button>
            </form>
            <div className="alert alert-warning mt-4 mb-0 small">Cuenta demostrativa: <strong>admin@example.com</strong> / <strong>pardo2026</strong>.</div>
          </div>
        </div>
      </div>
    </div>
  )
}

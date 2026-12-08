import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/useAuth.js'
import { getApiErrorMessage, reservationsApi } from '../../services/reservationsApi.js'

export default function AccesoCliente() {
  const [isRegistering, setIsRegistering] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { signIn } = useAuth()
  const navigate = useNavigate()

  const submit = async (event) => {
    event.preventDefault()
    setError('')
    setIsSubmitting(true)

    try {
      if (isRegistering) await reservationsApi.register(name, email, password)

      const data = await reservationsApi.login(email, password)
      if (data.user.role !== 'user') {
        setError('Esta cuenta no tiene el rol de cliente.')
        return
      }

      signIn(data)
      navigate('/cliente/perfil', { replace: true })
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, 'No se pudo acceder a la cuenta.'))
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="container py-5">
      <section className="card border-0 shadow-sm mx-auto login-card">
        <div className="card-body p-4 p-md-5">
          <Link to="/" className="text-decoration-none text-danger fw-bold">← PARDO</Link>
          <h1 className="h3 mt-4">{isRegistering ? 'Crear cuenta de cliente' : 'Acceso de cliente'}</h1>
          <p className="text-secondary">Ingresa para consultar tu perfil y reservar en PARDO.</p>
          <form onSubmit={submit}>
            {isRegistering && (
              <>
                <label className="form-label" htmlFor="client-name">Nombre</label>
                <input
                  className="form-control mb-3"
                  id="client-name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  autoComplete="name"
                  required
                />
              </>
            )}
            <label className="form-label" htmlFor="client-email">Correo</label>
            <input
              className="form-control mb-3"
              id="client-email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="email"
              required
            />
            <label className="form-label" htmlFor="client-password">Contraseña</label>
            <input
              className="form-control"
              id="client-password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete={isRegistering ? 'new-password' : 'current-password'}
              minLength={isRegistering ? 8 : undefined}
              required
            />
            {error && <div className="alert alert-danger mt-3 mb-0" role="alert">{error}</div>}
            <button className="btn btn-danger btn-lg w-100 mt-4" type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Procesando...' : isRegistering ? 'Crear cuenta e ingresar' : 'Ingresar'}
            </button>
          </form>
          <button
            className="btn btn-link px-0 mt-3"
            type="button"
            onClick={() => {
              setIsRegistering((current) => !current)
              setError('')
            }}
          >
            {isRegistering ? 'Ya tengo una cuenta' : 'Crear una cuenta de cliente'}
          </button>
        </div>
      </section>
    </div>
  )
}

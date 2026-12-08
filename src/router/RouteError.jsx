import { useRevalidator, useRouteError } from 'react-router-dom'

export default function RouteError() {
  const error = useRouteError()
  const revalidator = useRevalidator()
  const message = typeof error === 'string'
    ? error
    : error?.message || 'Ocurrió un error inesperado al cargar esta página.'

  return (
    <div className="container py-5">
      <div className="alert alert-danger" role="alert">
        <p className="mb-3">No se pudo cargar la información: {message}</p>
        <button
          className="btn btn-outline-danger"
          type="button"
          onClick={() => revalidator.revalidate()}
          disabled={revalidator.state === 'loading'}
        >
          {revalidator.state === 'loading' ? 'Cargando...' : 'Reintentar'}
        </button>
      </div>
    </div>
  )
}

export default function BookingApiStatus({ isLoading, error, onRetry }) {
  if (isLoading) {
    return (
      <div className="container py-5" role="status">
        Conectando con el servidor de reservas...
      </div>
    )
  }

  if (!error) return null

  return (
    <div className="container py-5">
      <div className="alert alert-danger" role="alert">
        <p className="mb-3">No se pudo conectar con el servidor: {error}</p>
        <button className="btn btn-outline-danger" type="button" onClick={onRetry}>
          Reintentar
        </button>
      </div>
    </div>
  )
}

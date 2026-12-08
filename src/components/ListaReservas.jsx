import { memo, useMemo } from 'react'
import { Link, useFetcher } from 'react-router-dom'

function formatDate(date) {
  return new Date(`${date}T12:00:00`).toLocaleDateString('es-PE', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

function ListaReservas({
  reservations,
  emptyMessage = 'Aún no hay reservas registradas.',
}) {
  const fetcher = useFetcher()
  const sortedReservations = useMemo(
    () => [...reservations].sort((a, b) => `${a.date}${a.startTime}`.localeCompare(`${b.date}${b.startTime}`)),
    [reservations],
  )

  if (!reservations.length) {
    return <div className="alert alert-light border mb-0">{emptyMessage}</div>
  }

  return (
    <div className="table-responsive">
      {fetcher.data?.error && <div className="alert alert-danger" role="alert">{fetcher.data.error}</div>}
      <table className="table table-hover align-middle mb-0">
        <thead className="table-light">
          <tr>
            <th>Cliente</th>
            <th>Fecha y horario</th>
            <th>Mesa</th>
            <th>Personas</th>
            <th><span className="visually-hidden">Acciones</span></th>
          </tr>
        </thead>
        <tbody>
          {sortedReservations.map((reservation) => (
            <tr key={reservation.id}>
              <td>
                <div className="fw-semibold">{reservation.name}</div>
                <div className="small text-secondary">{reservation.email}</div>
              </td>
              <td>
                {formatDate(reservation.date)}
                <div className="small text-secondary">{reservation.startTime}–{reservation.endTime}</div>
              </td>
              <td>Mesa {reservation.table}</td>
              <td>{reservation.guests}</td>
              <td className="text-end">
                <div className="d-flex justify-content-end gap-2">
                  <Link
                    className="btn btn-sm btn-outline-primary"
                    to={`/admin/reservas/${encodeURIComponent(reservation.id)}/editar`}
                  >
                    Editar
                  </Link>
                  <fetcher.Form method="post" action="/admin">
                    <input type="hidden" name="id" value={reservation.id} />
                    <button
                      className="btn btn-sm btn-outline-danger"
                      type="submit"
                      disabled={fetcher.state === 'submitting'}
                    >
                      {fetcher.state === 'submitting' ? 'Eliminando...' : 'Eliminar'}
                    </button>
                  </fetcher.Form>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default memo(ListaReservas)

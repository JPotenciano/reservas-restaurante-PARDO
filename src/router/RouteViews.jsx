import { useLoaderData } from 'react-router-dom'
import useBooking from '../hooks/useBooking.js'
import PanelAdmin from '../pages/admin/PanelAdmin.jsx'
import NuevaReserva from '../pages/cliente/NuevaReserva.jsx'

export function ReservationPage() {
  const loadedReservations = useLoaderData()
  const { reservations } = useBooking(loadedReservations)
  return <NuevaReserva reservations={reservations} />
}

export function AdminPage() {
  const loadedReservations = useLoaderData()
  const { reservations, stats } = useBooking(loadedReservations)
  return (
    <PanelAdmin
      reservations={reservations}
      stats={stats}
    />
  )
}

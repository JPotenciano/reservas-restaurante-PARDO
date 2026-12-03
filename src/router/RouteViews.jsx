import { Navigate } from 'react-router-dom'
import AdminLayout from '../componentes/AdminLayout.jsx'
import useBooking from '../hooks/useBooking.js'
import DashboardAdmin from '../pages/admin/DashboardAdmin.jsx'
import BuscarDisponibilidad from '../pages/cliente/BuscarDisponibilidad.jsx'
import BookingApiStatus from '../componentes/BookingApiStatus.jsx'

export function BookingPage() {
  const { reservations, addReservation, isLoading, loadError, reloadReservations } = useBooking()
  if (isLoading || loadError) {
    return <BookingApiStatus isLoading={isLoading} error={loadError} onRetry={reloadReservations} />
  }
  return <BuscarDisponibilidad reservations={reservations} addReservation={addReservation} />
}

export function AdminPage() {
  const {
    reservations,
    updateReservation,
    removeReservation,
    stats,
    isLoading,
    loadError,
    reloadReservations,
  } = useBooking()
  if (isLoading || loadError) {
    return <BookingApiStatus isLoading={isLoading} error={loadError} onRetry={reloadReservations} />
  }
  return (
    <DashboardAdmin
      reservations={reservations}
      updateReservation={updateReservation}
      removeReservation={removeReservation}
      stats={stats}
    />
  )
}

export function AdminRoute() {
  return sessionStorage.getItem('pardo-admin-token')
    ? <AdminLayout />
    : <Navigate to="/admin/login" replace />
}

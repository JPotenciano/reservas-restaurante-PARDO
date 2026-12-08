import { Navigate, useLoaderData } from 'react-router-dom'
import AdminLayout from '../componentes/AdminLayout.jsx'
import { useAuth } from '../context/useAuth.js'
import useBooking from '../hooks/useBooking.js'
import DashboardAdmin from '../pages/admin/DashboardAdmin.jsx'
import BuscarDisponibilidad from '../pages/cliente/BuscarDisponibilidad.jsx'

export function BookingPage() {
  const loadedReservations = useLoaderData()
  const { reservations } = useBooking(loadedReservations)
  return <BuscarDisponibilidad reservations={reservations} />
}

export function AdminPage() {
  const loadedReservations = useLoaderData()
  const { reservations, updateReservation, removeReservation, stats } = useBooking(loadedReservations)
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
  const { isAuthenticated, role } = useAuth()
  return isAuthenticated && role === 'admin'
    ? <AdminLayout />
    : <Navigate to="/admin/login" replace />
}

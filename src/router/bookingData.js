import { redirect } from 'react-router-dom'
import { createReservation, fetchReservations } from '../store/bookingSlice.js'
import { store } from '../store/store.js'

export async function reservationsLoader() {
  await store.dispatch(fetchReservations()).unwrap()
  return null
}

export async function adminReservationsLoader() {
  if (!sessionStorage.getItem('pardo-admin-token')) return redirect('/admin/login')
  return reservationsLoader()
}

export async function createReservationAction({ request }) {
  const formData = await request.formData()
  const reservation = {
    name: formData.get('name')?.toString().trim(),
    email: formData.get('email')?.toString().trim(),
    phone: formData.get('phone')?.toString().trim(),
    date: formData.get('date')?.toString(),
    startTime: formData.get('startTime')?.toString(),
    endTime: formData.get('endTime')?.toString(),
    table: Number(formData.get('table')),
    guests: Number(formData.get('guests')),
    notes: formData.get('notes')?.toString().trim() || '',
  }

  if (
    !reservation.name ||
    !reservation.email ||
    !reservation.phone ||
    !reservation.date ||
    !reservation.startTime ||
    !reservation.endTime ||
    !Number.isInteger(reservation.table) ||
    !Number.isInteger(reservation.guests)
  ) {
    return { error: 'Completa todos los campos requeridos antes de confirmar la reserva.' }
  }

  try {
    await store.dispatch(createReservation(reservation)).unwrap()
    return redirect('/confirmacion')
  } catch (error) {
    return { error: typeof error === 'string' ? error : 'No se pudo guardar la reserva.' }
  }
}

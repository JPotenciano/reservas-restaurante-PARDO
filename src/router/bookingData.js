import { redirect } from 'react-router-dom'
import { createReservation } from '../store/bookingSlice.js'
import { getApiErrorMessage, reservationsApi } from '../services/reservationsApi.js'
import { store } from '../store/store.js'

export async function reservationsLoader() {
  try {
    const { reservations } = await reservationsApi.list()
    if (!Array.isArray(reservations)) throw new Error('La respuesta del servidor no contiene una lista de reservas.')
    return reservations
  } catch (error) {
    throw new Error(getApiErrorMessage(error, 'No se pudieron cargar las reservas.'), { cause: error })
  }
}

export async function adminReservationsLoader() {
  const hasAdminRole = sessionStorage.getItem('pardo-user-role') === 'admin'
  if (!sessionStorage.getItem('pardo-admin-token') || !hasAdminRole) return redirect('/admin/login')
  return reservationsLoader()
}

export async function clientProfileLoader() {
  const isClient = sessionStorage.getItem('pardo-user-role') === 'client'
  if (!sessionStorage.getItem('pardo-admin-token') || !isClient) return redirect('/cliente/acceso')

  try {
    return await reservationsApi.profile()
  } catch (error) {
    throw new Error(getApiErrorMessage(error, 'No se pudo cargar el perfil del cliente.'), { cause: error })
  }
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

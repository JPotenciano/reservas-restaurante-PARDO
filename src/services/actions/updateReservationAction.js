import { redirect } from 'react-router-dom'
import { updateReservation } from '../../store/reservasSlice.js'
import { store } from '../../store/store.js'

export async function updateReservationAction({ request, params }) {
  const isAdmin = sessionStorage.getItem('pardo-user-role') === 'admin'
  if (!sessionStorage.getItem('pardo-admin-token') || !isAdmin) return redirect('/admin/login')

  const formData = await request.formData()
  const changes = {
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
    !changes.name ||
    !changes.email ||
    !changes.phone ||
    !changes.date ||
    !changes.startTime ||
    !changes.endTime ||
    changes.startTime >= changes.endTime ||
    !Number.isInteger(changes.table) ||
    !Number.isInteger(changes.guests)
  ) {
    return { error: 'Revisa los datos de la reserva antes de guardar.' }
  }

  try {
    await store.dispatch(updateReservation({ id: params.id, changes })).unwrap()
    return redirect('/admin')
  } catch (error) {
    return { error: typeof error === 'string' ? error : 'No se pudo actualizar la reserva.' }
  }
}

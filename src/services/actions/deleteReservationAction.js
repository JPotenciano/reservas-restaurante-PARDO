import { redirect } from 'react-router-dom'
import { removeReservation } from '../../store/reservasSlice.js'
import { store } from '../../store/store.js'

export async function deleteReservationAction({ request }) {
  const isAdmin = sessionStorage.getItem('pardo-user-role') === 'admin'
  if (!sessionStorage.getItem('pardo-admin-token') || !isAdmin) return redirect('/admin/login')

  const formData = await request.formData()
  const id = formData.get('id')?.toString()
  if (!id) return { error: 'No se indicó qué reserva eliminar.' }

  try {
    await store.dispatch(removeReservation(id)).unwrap()
    return { deletedId: id }
  } catch (error) {
    return { error: typeof error === 'string' ? error : 'No se pudo eliminar la reserva.' }
  }
}

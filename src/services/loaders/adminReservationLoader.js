import { redirect } from 'react-router-dom'
import { getApiErrorMessage } from '../api.js'
import { reservasService } from '../reservasService.js'

export async function adminReservationLoader({ params }) {
  const isAdmin = sessionStorage.getItem('pardo-user-role') === 'admin'
  if (!sessionStorage.getItem('pardo-admin-token') || !isAdmin) return redirect('/admin/login')

  try {
    return await reservasService.getById(params.id)
  } catch (error) {
    throw new Error(getApiErrorMessage(error, 'No se pudo cargar la reserva.'), { cause: error })
  }
}

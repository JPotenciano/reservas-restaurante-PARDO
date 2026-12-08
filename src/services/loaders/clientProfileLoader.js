import { redirect } from 'react-router-dom'
import { getApiErrorMessage } from '../api.js'
import { authService } from '../reservasService.js'

export async function clientProfileLoader() {
  const isClient = sessionStorage.getItem('pardo-user-role') === 'client'
  if (!sessionStorage.getItem('pardo-admin-token') || !isClient) {
    return redirect('/cliente/acceso')
  }

  try {
    return await authService.profile()
  } catch (error) {
    throw new Error(getApiErrorMessage(error, 'No se pudo cargar el perfil del cliente.'), { cause: error })
  }
}

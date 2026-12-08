import { getApiErrorMessage } from '../api.js'
import { reservasService } from '../reservasService.js'

export async function reservationsLoader() {
  try {
    const { reservations } = await reservasService.list()
    if (!Array.isArray(reservations)) throw new Error('La respuesta del servidor no contiene una lista de reservas.')
    return reservations
  } catch (error) {
    throw new Error(getApiErrorMessage(error, 'No se pudieron cargar las reservas.'), { cause: error })
  }
}

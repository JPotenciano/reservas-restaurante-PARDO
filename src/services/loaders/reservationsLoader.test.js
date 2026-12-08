jest.mock('../reservasService.js', () => ({
  reservasService: { list: jest.fn() },
}))

jest.mock('../api.js', () => ({
  getApiErrorMessage: jest.fn((error) => error.message),
}))

import { reservasService } from '../reservasService.js'
import { reservationsLoader } from './reservationsLoader.js'

test('returns the reservations read from the API', async () => {
  const reservations = [{ id: 'reservation-1', name: 'Ana Pérez' }]
  reservasService.list.mockResolvedValue({ reservations })

  await expect(reservationsLoader()).resolves.toEqual(reservations)
})

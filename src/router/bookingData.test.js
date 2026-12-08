jest.mock('../store/bookingSlice.js', () => ({
  createReservation: jest.fn((reservation) => ({ type: 'createReservation', payload: reservation })),
}))

jest.mock('../store/store.js', () => ({
  store: { dispatch: jest.fn() },
}))

jest.mock('../services/reservationsApi.js', () => ({
  getApiErrorMessage: jest.fn(),
  reservationsApi: { list: jest.fn() },
}))

jest.mock('react-router-dom', () => ({
  redirect: jest.fn((path) => ({
    status: 302,
    headers: { get: () => path },
  })),
}))

import { reservationsApi } from '../services/reservationsApi.js'
import { createReservation } from '../store/bookingSlice.js'
import { store } from '../store/store.js'
import { createReservationAction, reservationsLoader } from './bookingData.js'

const formValues = {
  name: 'Ana Pérez',
  email: 'ana@example.com',
  phone: '999123456',
  date: '2026-12-10',
  startTime: '18:00',
  endTime: '19:00',
  table: '3',
  guests: '2',
  notes: '',
}

function requestWith(values) {
  return {
    formData: async () => ({ get: (name) => values[name] ?? null }),
  }
}

describe('createReservationAction', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  test('reservationsLoader returns the reservations read from the API', async () => {
    const reservations = [{ id: 'reservation-1', name: 'Ana Pérez' }]
    reservationsApi.list.mockResolvedValue({ reservations })

    await expect(reservationsLoader()).resolves.toEqual(reservations)
  })

  test('converts form numbers, dispatches the create action, and redirects on success', async () => {
    store.dispatch.mockReturnValue({ unwrap: async () => ({ id: 'reservation-1' }) })

    const result = await createReservationAction({ request: requestWith(formValues) })

    expect(createReservation).toHaveBeenCalledWith({
      ...formValues,
      table: 3,
      guests: 2,
    })
    expect(result.status).toBe(302)
    expect(result.headers.get('Location')).toBe('/confirmacion')
  })

  test('returns a visible error when reservation data is incomplete', async () => {
    const incompleteValues = { ...formValues, email: '' }

    const result = await createReservationAction({ request: requestWith(incompleteValues) })

    expect(result.error).toMatch(/campos requeridos/i)
    expect(store.dispatch).not.toHaveBeenCalled()
  })

  test('returns the rejected action message instead of redirecting', async () => {
    store.dispatch.mockReturnValue({ unwrap: async () => { throw 'Mesa ocupada.' } })

    const result = await createReservationAction({ request: requestWith(formValues) })

    expect(result).toEqual({ error: 'Mesa ocupada.' })
  })
})

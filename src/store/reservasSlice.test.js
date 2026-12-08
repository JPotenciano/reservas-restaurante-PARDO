jest.mock('../services/api.js', () => ({
  getApiErrorMessage: jest.fn(),
}))

jest.mock('../services/reservasService.js', () => ({
  reservasService: {},
}))

import {
  reservasReducer,
  createReservation,
  fetchReservations,
  removeReservation,
  reservationsOverlap,
  updateReservation,
} from './reservasSlice.js'

const firstReservation = {
  id: 'reservation-1',
  date: '2026-12-10',
  startTime: '18:00',
  endTime: '19:00',
}

describe('reservasReducer', () => {
  test('tracks API loading and loaded reservations', () => {
    const loadingState = reservasReducer(undefined, fetchReservations.pending('request-1'))
    expect(loadingState.status).toBe('loading')

    const loadedState = reservasReducer(
      loadingState,
      fetchReservations.fulfilled([firstReservation], 'request-1'),
    )
    expect(loadedState.status).toBe('succeeded')
    expect(loadedState.items).toEqual([firstReservation])
  })

  test('applies successful create, update, and remove actions', () => {
    const createdReservation = { ...firstReservation, guests: 2 }
    const createdState = reservasReducer(
      undefined,
      createReservation.fulfilled(createdReservation, 'request-1', createdReservation),
    )
    expect(createdState.items).toEqual([createdReservation])
    expect(createdState.lastCreatedReservation).toEqual(createdReservation)

    const updatedState = reservasReducer(
      createdState,
      updateReservation.fulfilled(
        { id: firstReservation.id, changes: { guests: 3 } },
        'request-2',
        { id: firstReservation.id, changes: { guests: 3 } },
      ),
    )
    expect(updatedState.items[0].guests).toBe(3)

    const removedState = reservasReducer(
      updatedState,
      removeReservation.fulfilled(firstReservation.id, 'request-3', firstReservation.id),
    )
    expect(removedState.items).toEqual([])
  })

  test('records an API error when loading fails', () => {
    const failedState = reservasReducer(
      undefined,
      fetchReservations.rejected(null, 'request-1', undefined, 'Servidor no disponible'),
    )
    expect(failedState.status).toBe('failed')
    expect(failedState.error).toBe('Servidor no disponible')
  })
})

test('allows back-to-back bookings without treating them as overlapping', () => {
  expect(reservationsOverlap(firstReservation, {
    ...firstReservation,
    startTime: '19:00',
    endTime: '20:00',
  })).toBe(false)
})

test('detects an actual time overlap', () => {
  expect(reservationsOverlap(firstReservation, {
    ...firstReservation,
    startTime: '18:30',
    endTime: '19:30',
  })).toBe(true)
})

test('rejects a conflicting reservation before calling the API', async () => {
  const reservation = { ...firstReservation, table: 2 }
  const action = createReservation(reservation)
  const result = await action(
    jest.fn(),
    () => ({ reservations: { items: [{ ...firstReservation, table: 2 }] } }),
    undefined,
  )

  expect(result.type).toBe('reservations/create/rejected')
  expect(result.payload).toMatch(/ya está reservada/)
})

import { bookingReducer, reservationsOverlap } from './bookingSlice.js'

const firstReservation = {
  id: 'reservation-1',
  date: '2026-12-10',
  startTime: '18:00',
  endTime: '19:00',
}

describe('bookingReducer', () => {
  test('loads, updates, and removes reservations', () => {
    const loadedState = bookingReducer(
      { reservations: [] },
      { type: 'reservations/load', payload: [firstReservation] },
    )
    expect(loadedState.reservations).toEqual([firstReservation])

    const updatedState = bookingReducer(loadedState, {
      type: 'reservations/update',
      payload: { id: firstReservation.id, changes: { guests: 3 } },
    })
    expect(updatedState.reservations[0]).toMatchObject({ guests: 3 })

    const removedState = bookingReducer(updatedState, {
      type: 'reservations/remove',
      payload: firstReservation.id,
    })
    expect(removedState.reservations).toEqual([])
  })

  test('does not mutate the existing state when adding a reservation', () => {
    const initialState = { reservations: [firstReservation] }
    const nextReservation = { ...firstReservation, id: 'reservation-2' }

    const nextState = bookingReducer(initialState, {
      type: 'reservations/add',
      payload: nextReservation,
    })

    expect(nextState.reservations).toHaveLength(2)
    expect(initialState.reservations).toHaveLength(1)
  })
})

test('allows back-to-back bookings without treating them as overlapping', () => {
  expect(reservationsOverlap(firstReservation, {
    ...firstReservation,
    startTime: '19:00',
    endTime: '20:00',
  })).toBe(false)
})

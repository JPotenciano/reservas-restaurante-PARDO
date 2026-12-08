jest.mock('../../store/reservasSlice.js', () => ({
  removeReservation: jest.fn((id) => ({ type: 'removeReservation', payload: id })),
}))

jest.mock('../../store/store.js', () => ({
  store: { dispatch: jest.fn() },
}))

jest.mock('react-router-dom', () => ({
  redirect: jest.fn((path) => ({ status: 302, path })),
}))

import { removeReservation } from '../../store/reservasSlice.js'
import { store } from '../../store/store.js'
import { deleteReservationAction } from './deleteReservationAction.js'

describe('deleteReservationAction', () => {
  beforeEach(() => {
    sessionStorage.setItem('pardo-admin-token', 'admin-token')
    sessionStorage.setItem('pardo-user-role', 'admin')
    jest.clearAllMocks()
  })

  test('dispatches the selected reservation deletion', async () => {
    store.dispatch.mockReturnValue({ unwrap: async () => undefined })
    const request = { formData: async () => ({ get: () => 'reservation-1' }) }

    await expect(deleteReservationAction({ request })).resolves.toEqual({
      deletedId: 'reservation-1',
    })
    expect(removeReservation).toHaveBeenCalledWith('reservation-1')
  })
})

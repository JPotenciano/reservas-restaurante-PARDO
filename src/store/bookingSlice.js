export function reservationsOverlap(first, second) {
  return first.startTime < second.endTime && first.endTime > second.startTime
}

export function bookingReducer(state, action) {
  switch (action.type) {
    case 'reservations/load':
      return { reservations: action.payload }
    case 'reservations/add':
      return {
        reservations: [...state.reservations, action.payload],
      }
    case 'reservations/update':
      return {
        reservations: state.reservations.map((reservation) =>
          reservation.id === action.payload.id
            ? { ...reservation, ...action.payload.changes }
            : reservation,
        ),
      }
    case 'reservations/remove':
      return {
        reservations: state.reservations.filter(
          (reservation) => reservation.id !== action.payload,
        ),
      }
    default:
      return state
  }
}

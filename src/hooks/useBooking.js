import { useEffect, useMemo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { reservationsLoaded, reservationsOverlap } from '../store/reservasSlice.js'

export { reservationsOverlap }

export default function useBooking(initialReservations = []) {
  const dispatch = useDispatch()
  const storedReservations = useSelector((state) => state.reservations.items)
  const status = useSelector((state) => state.reservations.status)

  useEffect(() => {
    dispatch(reservationsLoaded(initialReservations))
  }, [dispatch, initialReservations])

  const reservations = status === 'idle' ? initialReservations : storedReservations

  const stats = useMemo(() => {
    const today = new Date()
    const todayKey = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`
    return {
      total: reservations.length,
      guests: reservations.reduce((total, reservation) => total + Number(reservation.guests), 0),
      today: reservations.filter((reservation) => reservation.date === todayKey).length,
    }
  }, [reservations])

  return {
    reservations,
    stats,
  }
}

import { useCallback, useEffect, useMemo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  createReservation,
  fetchReservations,
  removeReservation,
  reservationsLoaded,
  reservationsOverlap,
  updateReservation,
} from '../store/bookingSlice.js'

export { reservationsOverlap }

export default function useBooking(initialReservations = []) {
  const dispatch = useDispatch()
  const storedReservations = useSelector((state) => state.reservations.items)
  const status = useSelector((state) => state.reservations.status)
  const loadError = useSelector((state) => state.reservations.error)

  useEffect(() => {
    dispatch(reservationsLoaded(initialReservations))
  }, [dispatch, initialReservations])

  const reservations = status === 'idle' ? initialReservations : storedReservations

  const addReservation = useCallback(async (reservation) => {
    try {
      return {
        success: true,
        reservation: await dispatch(createReservation(reservation)).unwrap(),
      }
    } catch (error) {
      return { success: false, message: error }
    }
  }, [dispatch])

  const updateBooking = useCallback(async (id, changes) => {
    try {
      await dispatch(updateReservation({ id, changes })).unwrap()
      return { success: true }
    } catch (error) {
      return { success: false, message: error }
    }
  }, [dispatch])

  const removeBooking = useCallback(async (id) => {
    try {
      await dispatch(removeReservation(id)).unwrap()
      return { success: true }
    } catch (error) {
      return { success: false, message: error }
    }
  }, [dispatch])

  const reloadReservations = useCallback(
    () => dispatch(fetchReservations()).unwrap(),
    [dispatch],
  )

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
    addReservation,
    updateReservation: updateBooking,
    removeReservation: removeBooking,
    stats,
    isLoading: status === 'loading',
    loadError,
    reloadReservations,
  }
}

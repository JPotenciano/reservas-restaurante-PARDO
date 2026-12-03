import { useCallback, useEffect, useMemo, useReducer, useRef, useState } from 'react'
import {
  bookingReducer,
  reservationsOverlap,
} from '../store/bookingSlice.js'
import { BookingContext } from './bookingContext.js'
import { reservationsApi } from '../services/reservationsApi.js'

function getTodayKey() {
  const now = new Date()
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
}

export function BookingProvider({ children }) {
  const [state, dispatch] = useReducer(bookingReducer, { reservations: [] })
  const [isLoading, setIsLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const latestFetch = useRef(0)

  const fetchReservations = useCallback(async () => {
    const fetchId = ++latestFetch.current
    try {
      const { reservations } = await reservationsApi.list()
      if (fetchId === latestFetch.current) {
        dispatch({ type: 'reservations/load', payload: reservations })
        setLoadError('')
      }
    } catch (error) {
      if (fetchId === latestFetch.current) setLoadError(error.message)
    }
  }, [])

  const reloadReservations = useCallback(async () => {
    setIsLoading(true)
    setLoadError('')
    await fetchReservations()
    setIsLoading(false)
  }, [fetchReservations])

  useEffect(() => {
    let active = true
    const unsubscribe = reservationsApi.subscribe(() => {
      fetchReservations()
    })
    Promise.resolve()
      .then(() => (active ? fetchReservations() : undefined))
      .finally(() => {
        if (active) setIsLoading(false)
      })

    return () => {
      active = false
      unsubscribe()
    }
  }, [fetchReservations])

  const addReservation = useCallback(async (reservation) => {
    const hasConflict = state.reservations.some(
      (item) =>
        item.date === reservation.date &&
        Number(item.table) === Number(reservation.table) &&
        reservationsOverlap(item, reservation),
    )

    if (hasConflict) {
      return {
        success: false,
        message: 'Esa mesa ya está reservada en ese horario. Elige otra mesa u hora.',
      }
    }

    try {
      const { reservation: savedReservation } = await reservationsApi.create(reservation)
      dispatch({ type: 'reservations/add', payload: savedReservation })
      return { success: true, reservation: savedReservation }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }, [state.reservations])

  const updateReservation = useCallback(async (id, changes) => {
    const hasConflict = state.reservations.some(
      (item) =>
        item.id !== id &&
        item.date === changes.date &&
        Number(item.table) === Number(changes.table) &&
        reservationsOverlap(item, changes),
    )

    if (hasConflict) {
      return {
        success: false,
        message: 'Esa mesa ya está reservada en ese horario. Elige otra mesa u hora.',
      }
    }

    try {
      await reservationsApi.update(id, changes)
      dispatch({ type: 'reservations/update', payload: { id, changes } })
      return { success: true }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }, [state.reservations])

  const removeReservation = useCallback(async (id) => {
    try {
      await reservationsApi.remove(id)
      dispatch({ type: 'reservations/remove', payload: id })
      return { success: true }
    } catch (error) {
      return { success: false, message: error.message }
    }
  }, [])

  const getReservationsForDate = useCallback(
    (date) => state.reservations.filter((reservation) => reservation.date === date),
    [state.reservations],
  )

  const stats = useMemo(() => ({
    total: state.reservations.length,
    guests: state.reservations.reduce(
      (total, reservation) => total + Number(reservation.guests),
      0,
    ),
    today: state.reservations.filter(
      (reservation) => reservation.date === getTodayKey(),
    ).length,
  }), [state.reservations])

  const value = useMemo(() => ({
    reservations: state.reservations,
    addReservation,
    updateReservation,
    removeReservation,
    getReservationsForDate,
    stats,
    isLoading,
    loadError,
    reloadReservations,
  }), [
    state.reservations,
    addReservation,
    updateReservation,
    removeReservation,
    getReservationsForDate,
    stats,
    isLoading,
    loadError,
    reloadReservations,
  ])

  return (
    <BookingContext.Provider value={value}>
      {children}
    </BookingContext.Provider>
  )
}

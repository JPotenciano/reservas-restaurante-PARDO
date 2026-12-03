import { useContext } from 'react'
import { BookingContext } from '../context/bookingContext.js'

export { reservationsOverlap } from '../store/bookingSlice.js'

export default function useBooking() {
  const context = useContext(BookingContext)
  if (!context) {
    throw new Error('useBooking debe utilizarse dentro de BookingProvider')
  }
  return context
}

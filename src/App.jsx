import { RouterProvider } from 'react-router-dom'
import router from './router/router.jsx'
import { BookingProvider } from './context/BookingContext.jsx'

export default function App() {
  return (
    <BookingProvider>
      <RouterProvider router={router} />
    </BookingProvider>
  )
}

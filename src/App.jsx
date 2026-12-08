import { useEffect } from 'react'
import { Provider, useDispatch } from 'react-redux'
import { RouterProvider } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext.jsx'
import router from './router/router.jsx'
import { reservationsApi } from './services/reservationsApi.js'
import { fetchReservations } from './store/bookingSlice.js'
import { store } from './store/store.js'

function ReservationEvents() {
  const dispatch = useDispatch()

  useEffect(() => reservationsApi.subscribe(() => {
    dispatch(fetchReservations())
  }), [dispatch])

  return null
}

export default function App() {
  return (
    <AuthProvider>
      <Provider store={store}>
        <ReservationEvents />
        <RouterProvider router={router} />
      </Provider>
    </AuthProvider>
  )
}

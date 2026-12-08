import { createBrowserRouter, Navigate } from 'react-router-dom'
import Layout from '../componentes/Layout.jsx'
import Login from '../pages/admin/Login.jsx'
import AccesoCliente from '../pages/cliente/AccesoCliente.jsx'
import Confirmacion from '../pages/cliente/Confirmacion.jsx'
import PerfilCliente from '../pages/cliente/PerfilCliente.jsx'
import { AdminPage, AdminRoute, BookingPage } from './RouteViews.jsx'
import RouteError from './RouteError.jsx'
import { adminReservationsLoader, clientProfileLoader, createReservationAction, reservationsLoader } from './bookingData.js'

const router = createBrowserRouter([
  {
    element: <Layout />,
    errorElement: <RouteError />,
    children: [
      { path: '/', element: <BookingPage />, loader: reservationsLoader, action: createReservationAction },
      { path: '/confirmacion', element: <Confirmacion /> },
      { path: '/cliente/acceso', element: <AccesoCliente /> },
      { path: '/cliente/perfil', element: <PerfilCliente />, loader: clientProfileLoader },
    ],
  },
  { path: '/admin/login', element: <Login /> },
  {
    path: '/admin',
    element: <AdminRoute />,
    errorElement: <RouteError />,
    children: [{ index: true, element: <AdminPage />, loader: adminReservationsLoader }],
  },
  { path: '*', element: <Navigate to="/" replace /> },
])

export default router

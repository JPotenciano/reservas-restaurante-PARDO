import { createBrowserRouter, Navigate } from 'react-router-dom'
import Layout from '../components/Layout.jsx'
import AdminLayout from '../components/AdminLayout.jsx'
import RutaProtegida from '../components/subcomponetes/RutaProtegida.jsx'
import Home from '../pages/Home.jsx'
import EditarReserva from '../pages/admin/EditarReserva.jsx'
import Login from '../pages/admin/Login.jsx'
import AccesoCliente from '../pages/cliente/AccesoCliente.jsx'
import Confirmacion from '../pages/cliente/Confirmacion.jsx'
import Registro from '../pages/cliente/Registro.jsx'
import PerfilCliente from '../pages/cliente/PerfilCliente.jsx'
import { AdminPage, ReservationPage } from './RouteViews.jsx'
import RouteError from './RouteError.jsx'
import { createReservationAction } from '../services/actions/createReservationAction.js'
import { deleteReservationAction } from '../services/actions/deleteReservationAction.js'
import { updateReservationAction } from '../services/actions/updateReservationAction.js'
import { adminReservationLoader } from '../services/loaders/adminReservationLoader.js'
import { adminReservationsLoader } from '../services/loaders/adminReservationsLoader.js'
import { clientProfileLoader } from '../services/loaders/clientProfileLoader.js'
import { reservationsLoader } from '../services/loaders/reservationsLoader.js'

const router = createBrowserRouter([
  {
    element: <Layout />,
    errorElement: <RouteError />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/reservas/nueva', element: <ReservationPage />, loader: reservationsLoader, action: createReservationAction },
      { path: '/confirmacion', element: <Confirmacion /> },
      { path: '/cliente/acceso', element: <AccesoCliente /> },
      { path: '/cliente/registro', element: <Registro /> },
      { path: '/cliente/perfil', element: <PerfilCliente />, loader: clientProfileLoader },
    ],
  },
  { path: '/admin/login', element: <Login /> },
  {
    path: '/admin',
    element: <RutaProtegida role="admin"><AdminLayout /></RutaProtegida>,
    errorElement: <RouteError />,
    action: deleteReservationAction,
    children: [
      { index: true, element: <AdminPage />, loader: adminReservationsLoader },
      {
        path: 'reservas/:id/editar',
        element: <EditarReserva />,
        loader: adminReservationLoader,
        action: updateReservationAction,
      },
    ],
  },
  { path: '*', element: <Navigate to="/" replace /> },
])

export default router

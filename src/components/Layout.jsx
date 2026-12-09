import { Outlet } from 'react-router-dom'
import Footer from './subcomponetes/Footer.jsx'
import Navbar from './subcomponetes/Navbar.jsx'

export default function Layout() {
  return (
    <div className="min-vh-100 d-flex flex-column bg-light">
      <Navbar />
      <main className="flex-grow-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

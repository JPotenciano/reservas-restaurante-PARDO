import { redirect } from 'react-router-dom'
import { reservationsLoader } from './reservationsLoader.js'

export async function adminReservationsLoader() {
  const hasAdminRole = sessionStorage.getItem('pardo-user-role') === 'admin'
  if (!sessionStorage.getItem('pardo-admin-token') || !hasAdminRole) return redirect('/admin/login')
  return reservationsLoader()
}

import { render, screen, within } from '@testing-library/react'
import ListaReservas from './ListaReservas.jsx'

jest.mock('react-router-dom', () => {
  const React = jest.requireActual('react')
  return {
    Link: ({ to, children, ...props }) => React.createElement('a', { href: to, ...props }, children),
    useFetcher: () => ({ data: null, state: 'idle', Form: 'form' }),
  }
})

const reservation = {
  id: 'reservation-1',
  name: 'Ana Pérez',
  email: 'ana@example.com',
  phone: '999123456',
  date: '2026-12-10',
  startTime: '18:00',
  endTime: '19:00',
  table: 3,
  guests: 2,
  notes: '',
}

describe('ListaReservas', () => {
  test('posts the selected reservation ID to the delete action', () => {
    render(<ListaReservas reservations={[reservation]} />)

    const form = screen.getByRole('button', { name: 'Eliminar' }).closest('form')
    expect(form).toHaveAttribute('action', '/admin')
    expect(form).toHaveAttribute('method', 'post')
    expect(within(form).getByDisplayValue(reservation.id)).toHaveAttribute('name', 'id')
  })

  test('links each reservation to its edit route', () => {
    render(<ListaReservas reservations={[reservation]} />)

    expect(screen.getByRole('link', { name: 'Editar' })).toHaveAttribute(
      'href',
      `/admin/reservas/${reservation.id}/editar`,
    )
  })
})

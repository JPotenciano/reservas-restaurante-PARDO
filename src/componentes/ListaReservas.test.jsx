import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import ListaReservas from './ListaReservas.jsx'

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
  test('calls onRemove with the selected reservation ID', () => {
    const onRemove = jest.fn()
    render(<ListaReservas reservations={[reservation]} onRemove={onRemove} />)

    fireEvent.click(screen.getByRole('button', { name: 'Cancelar' }))

    expect(onRemove).toHaveBeenCalledWith(reservation.id)
  })

  test('submits edited reservations with numeric table and guest values', async () => {
    const onUpdate = jest.fn().mockResolvedValue({ success: true })
    render(<ListaReservas reservations={[reservation]} onUpdate={onUpdate} />)

    fireEvent.click(screen.getByRole('button', { name: 'Actualizar' }))
    fireEvent.click(screen.getByRole('button', { name: 'Guardar cambios' }))

    await waitFor(() => {
      expect(onUpdate).toHaveBeenCalledWith(
        reservation.id,
        expect.objectContaining({ table: 3, guests: 2 }),
      )
    })
  })
})

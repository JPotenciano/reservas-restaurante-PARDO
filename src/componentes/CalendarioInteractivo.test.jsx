import { fireEvent, render, screen } from '@testing-library/react'
import CalendarioInteractivo from './CalendarioInteractivo.jsx'

describe('CalendarioInteractivo', () => {
  test('shows reservation counts and selects the chosen date', () => {
    const onSelectDate = jest.fn()
    render(
      <CalendarioInteractivo
        selectedDate="2026-12-10"
        onSelectDate={onSelectDate}
        reservations={[{ date: '2026-12-10' }]}
      />,
    )

    fireEvent.click(screen.getByRole('button', { name: /10 Diciembre, 1 reservas/ }))

    expect(onSelectDate).toHaveBeenCalledWith('2026-12-10')
  })
})

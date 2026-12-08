import { Form, Link, useActionData, useLoaderData, useNavigation } from 'react-router-dom'

export default function EditarReserva() {
  const { reservation } = useLoaderData()
  const actionData = useActionData()
  const navigation = useNavigation()
  const isSubmitting = navigation.state === 'submitting'

  return (
    <section className="card border-0 shadow-sm">
      <div className="card-body p-4 p-lg-5">
        <h1 className="h3">Editar reserva</h1>
        <p className="text-secondary">Actualiza los datos y guarda los cambios.</p>
        <Form method="post">
          <div className="row g-3">
            <div className="col-12 col-md-6">
              <label className="form-label" htmlFor="name">Nombre completo</label>
              <input className="form-control" id="name" name="name" defaultValue={reservation.name} required maxLength={80} />
            </div>
            <div className="col-12 col-md-6">
              <label className="form-label" htmlFor="email">Correo</label>
              <input className="form-control" id="email" name="email" type="email" defaultValue={reservation.email} required />
            </div>
            <div className="col-12 col-md-6">
              <label className="form-label" htmlFor="phone">Teléfono</label>
              <input className="form-control" id="phone" name="phone" defaultValue={reservation.phone} required maxLength={20} />
            </div>
            <div className="col-12 col-md-6">
              <label className="form-label" htmlFor="date">Fecha</label>
              <input className="form-control" id="date" name="date" type="date" defaultValue={reservation.date} required />
            </div>
            <div className="col-6 col-md-3">
              <label className="form-label" htmlFor="startTime">Desde</label>
              <input className="form-control" id="startTime" name="startTime" type="time" defaultValue={reservation.startTime} required />
            </div>
            <div className="col-6 col-md-3">
              <label className="form-label" htmlFor="endTime">Hasta</label>
              <input className="form-control" id="endTime" name="endTime" type="time" defaultValue={reservation.endTime} required />
            </div>
            <div className="col-6 col-md-3">
              <label className="form-label" htmlFor="table">Mesa</label>
              <select className="form-select" id="table" name="table" defaultValue={reservation.table} required>
                {Array.from({ length: 12 }, (_, index) => index + 1).map((table) => (
                  <option key={table} value={table}>Mesa {table}</option>
                ))}
              </select>
            </div>
            <div className="col-6 col-md-3">
              <label className="form-label" htmlFor="guests">Personas</label>
              <select className="form-select" id="guests" name="guests" defaultValue={reservation.guests} required>
                {Array.from({ length: 8 }, (_, index) => index + 1).map((guests) => (
                  <option key={guests} value={guests}>{guests}</option>
                ))}
              </select>
            </div>
            <div className="col-12">
              <label className="form-label" htmlFor="notes">Nota especial</label>
              <input className="form-control" id="notes" name="notes" defaultValue={reservation.notes || ''} maxLength={180} />
            </div>
          </div>
          {actionData?.error && <div className="alert alert-danger mt-3" role="alert">{actionData.error}</div>}
          <div className="d-flex justify-content-end gap-2 mt-4">
            <Link className="btn btn-outline-secondary" to="/admin">Cancelar</Link>
            <button className="btn btn-primary" type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Guardando...' : 'Guardar cambios'}
            </button>
          </div>
        </Form>
      </div>
    </section>
  )
}

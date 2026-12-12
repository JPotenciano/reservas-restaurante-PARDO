import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <section className="bg-dark text-white">
      <div className="container py-5 py-lg-6">
        <div className="row align-items-center g-4 py-lg-5">
          <div className="col-lg-8">
            <span className="badge rounded-pill text-bg-danger mb-3">PARDO · COCINA DE BARRIO</span>
            <h1 className="display-4 fw-bold">Una mesa lista para NAVIDAD <span className="text-warning">disfrutar.</span></h1>
            <p className="lead text-white-50">Elige el día y la hora; nosotros nos encargamos del resto.</p>
            <Link className="btn btn-danger btn-lg rounded-pill px-4 mt-3" to="/reservas/nueva">
              Reservar una mesa
            </Link>
          </div>
          <div className="col-lg-4">
            <div className="bg-white bg-opacity-10 rounded-4 p-4">
              <h2 className="h4">¿Ya eres cliente?</h2>
              <p className="text-white-50">Ingresa a tu cuenta para consultar tu perfil.</p>
              <Link className="btn btn-outline-light rounded-pill" to="/cliente/acceso">Acceso cliente</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

# PARDO | Reservas de restaurante

Aplicación responsiva para consultar fechas, registrar reservas y administrarlas desde un panel. Construida con React, Redux Toolkit, React Router, Axios, Vite y Bootstrap.

La estructura separa páginas por rol en `src/pages`, elementos reutilizables en `src/components`, rutas en `src/router`, estilos globales en `src/styles.css`, Axios y servicios en `src/services`, y la sesión y reservas en `src/context` y `src/store`. Los loaders y actions viven en subcarpetas propias de `src/services`.

## Requisitos

- Node.js 20.19+ o 22.12+
- npm

## Instalación y ejecución

La interfaz y la API son procesos independientes. En una terminal inicia la API:

```bash
cd D:\zReact\di2-03-backend-express-products
npm install
npm start
```

En otra terminal, inicia el frontend:

```bash
cd D:\zReact\gestion-restaurante
npm install
npm run dev
```

Abre la URL que muestra Vite en la terminal (por defecto, `http://localhost:5173`).
El frontend consume la API REST del servidor Express mediante Axios. Redux Toolkit administra las reservas y Context + `useReducer` administra la autenticación y el rol activo. Los loaders de React Router leen las reservas del backend y una action procesa su creación. Los endpoints incluyen `GET/POST /reservations` y `GET/PATCH/DELETE /reservations/:id`; la consulta por ID y las operaciones de actualización y eliminación requieren rol administrativo. El flujo `GET /reservations/events` usa Server-Sent Events para notificar cambios y actualizar las vistas abiertas sin recargar la página. Configura la dirección de la API con `VITE_API_URL` (ver `.env.example`). Las reservas no se guardan en el navegador.

## Otros comandos

```bash
npm run lint     # Revisa el código con ESLint
npm run build    # Genera la versión de producción en dist/
npm run preview  # Sirve localmente la versión de producción
npm test         # Ejecuta pruebas con Jest y React Testing Library
npm run test:watch # Ejecuta las pruebas en modo observación
```

El flujo de GitHub Actions ejecuta pruebas, lint y build en cada `push` y `pull_request`.

Bootstrap se instala como dependencia del proyecto y sus estilos y JavaScript se cargan desde `src/main.jsx`.

## Funcionalidades

- Formulario de reserva responsivo con datos del cliente, fecha, horario y mesa.
- Calendario interactivo con el número de reservas por día.
- Validación de horarios solapados para impedir reservar la misma mesa dos veces.
- Confirmación de reserva y persistencia en el servidor Express mediante la API de reservas.
- Panel administrativo para consultar, actualizar y cancelar reservas.

Para la demostración académica, el acceso administrativo usa la contraseña `pardo2026`. La autenticación y el almacenamiento son locales y no están diseñados para producción ni para sincronizar entre dispositivos.

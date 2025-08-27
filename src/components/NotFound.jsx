import { Link } from 'react-router-dom'

export default function NotFound(){
  return (
    <div>
      <h2>404 - Página no encontrada</h2>
      <p>El recurso que intentaste abrir no existe.</p>
      <Link className="btn" to="/">Volver al inicio</Link>
    </div>
  )
}

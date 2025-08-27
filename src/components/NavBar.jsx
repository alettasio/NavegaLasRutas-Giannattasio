import { Link, NavLink } from 'react-router-dom'

const categories = [
  { id: 'notebooks', label: 'Notebooks' },
  { id: 'telefonia', label: 'Telefonía' },
  { id: 'hogar', label: 'Hogar' },
]

export default function NavBar() {
  return (
    <nav className="nav">
      <Link to="/" className="brand">🛒 Tienda React</Link>
      <NavLink to="/" end>Inicio</NavLink>
      {categories.map(c => (
        <NavLink key={c.id} to={`/category/${c.id}`}>{c.label}</NavLink>
      ))}
      <span className="spacer" />
      <Link to="/cart" title="CartWidget (futuro)">🧺</Link>
    </nav>
  )
}

import { Link } from 'react-router-dom'

export default function Item({ item }){
  return (
    <article className="card">
      <img src={item.image} alt={item.title} />
      <div className="p16">
        <h3>{item.title}</h3>
        <p className="badge">{item.category}</p>
        <p className="price">${'{'}item.price.toLocaleString(){'}'}</p>
        <Link className="btn" to={`/item/${item.id}`}>Ver detalle</Link>
      </div>
    </article>
  )
}

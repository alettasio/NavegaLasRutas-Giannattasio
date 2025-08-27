import ItemCount from './ItemCount.jsx'

export default function ItemDetail({ item }){
  return (
    <section className="detail">
      <img src={item.image} alt={item.title} />
      <div>
        <h2>{item.title}</h2>
        <p className="badge">Categoría: {item.category}</p>
        <p>{item.description}</p>
        <p className="price">${'{'}item.price.toLocaleString(){'}'}</p>
        <ItemCount initial={1} stock={item.stock} onAdd={(qty) => alert(`Agregado ${'{'}qty{'}'} (simulado)`)}/>
      </div>
    </section>
  )
}

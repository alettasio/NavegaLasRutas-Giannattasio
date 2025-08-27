import { useState } from 'react'

export default function ItemCount({ initial = 1, stock = 10, onAdd }){
  const [qty, setQty] = useState(initial)
  const inc = () => setQty(q => Math.min(stock, q + 1))
  const dec = () => setQty(q => Math.max(1, q - 1))
  return (
    <div className="count">
      <button onClick={dec} aria-label="Decrementar">-</button>
      <span>{qty}</span>
      <button onClick={inc} aria-label="Incrementar">+</button>
      <button className="btn" onClick={() => onAdd?.(qty)}>Agregar al carrito</button>
    </div>
  )
}

import Item from './Item.jsx'

export default function ItemList({ items }){
  return (
    <div className="grid">
      {items.map(prod => <Item key={prod.id} item={prod} />)}
    </div>
  )
}

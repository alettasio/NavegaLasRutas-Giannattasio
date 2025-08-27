import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { fetchProducts } from '../data/mockApi.js'
import ItemList from '../components/ItemList.jsx'

export default function ItemListContainer({ greeting }){
  const { categoryId } = useParams()
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    setLoading(true)
    setError(null)
    fetchProducts(categoryId)
      .then(setItems)
      .catch(err => setError(err.message || 'Error al cargar'))
      .finally(() => setLoading(false))
  }, [categoryId])

  if (loading) return <p className="loading">Cargando productos...</p>
  if (error) return <p role="alert">Ocurrió un error: {error}</p>

  return (
    <section>
      {greeting && <h2>{greeting}</h2>}
      {categoryId && <p className="badge">Categoría: {categoryId}</p>}
      <ItemList items={items} />
    </section>
  )
}

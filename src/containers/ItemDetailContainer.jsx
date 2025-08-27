import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { fetchProductById } from '../data/mockApi.js'
import ItemDetail from '../components/ItemDetail.jsx'

export default function ItemDetailContainer(){
  const { itemId } = useParams()
  const [item, setItem] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    setLoading(true)
    setError(null)
    fetchProductById(itemId)
      .then(setItem)
      .catch(err => setError(err.message || 'Error al cargar'))
      .finally(() => setLoading(false))
  }, [itemId])

  if (loading) return <p className="loading">Cargando detalle...</p>
  if (error) return <p role="alert">Ocurrió un error: {error}</p>
  if (!item) return <p>No se encontró el producto.</p>

  return <ItemDetail item={item} />
}

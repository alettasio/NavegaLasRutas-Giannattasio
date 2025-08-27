import { productos } from './productos.js'

const delay = (ms) => new Promise(res => setTimeout(res, ms))

export async function fetchProducts(categoryId){
  await delay(600) // retardo simulado
  if (!categoryId) return productos
  return productos.filter(p => p.category === categoryId)
}

export async function fetchProductById(id){
  await delay(600) // retardo simulado
  const prod = productos.find(p => p.id === id)
  if (!prod) throw new Error('Producto no encontrado')
  return prod
}

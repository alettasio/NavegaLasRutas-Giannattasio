# NavegaLasRutas+Giannattasio

Entrega 2: Navega las rutas — React Router + contenedores y componentes de presentación.

## Cómo correr
1. Instalar dependencias
```bash
npm i
```
2. Levantar el proyecto
```bash
npm run dev
```
3. Abrir la URL que te muestra Vite (por defecto http://localhost:5173).

## Estructura
- **React Router** con rutas:
  - `/` catálogo principal
  - `/category/:categoryId` catálogo filtrado por categoría
  - `/item/:itemId` detalle del producto
  - `*` 404
- **Contenedores**: `ItemListContainer`, `ItemDetailContainer`
- **Presentación**: `ItemList`, `Item`, `ItemDetail`, `NavBar`, `ItemCount`

## Datos
Se usan "Promesas" simuladas con `setTimeout` para obtener:
- listado de productos
- un producto por id

## Entrega
Subí este proyecto a tu repo con el nombre **NavegaLasRutas+Giannattasio** y pasá el link al último commit.

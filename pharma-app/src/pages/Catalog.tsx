import React from 'react'
import { useProducts } from '@hooks/useProducts'

export default function Catalog() {
  const { items, loading, error } = useProducts()
  if (loading) return <p>Cargando catálogo…</p>
  if (error) return <p className="text-red-600">Error cargando productos.</p>

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Catálogo</h2>
      <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map(p => (
          <li key={p.id} className="border rounded p-4 flex flex-col">
            {p.url && <img src={p.url} alt={p.nombre} className="h-32 object-contain mb-2" />}
            <h3 className="font-semibold mb-1">{p.nombre}</h3>
            <p className="text-sm text-gray-600 flex-grow">{p.indicaciones}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
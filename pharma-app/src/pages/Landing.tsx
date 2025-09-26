import React from 'react'
import { Link } from 'react-router-dom'

export default function Landing() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-green-50 to-white">
      <h1 className="text-4xl font-bold mb-4">Bienvenido a MiPharma</h1>
      <p className="mb-6 text-gray-700">Tu catálogo en línea de productos farmacéuticos.</p>
      <Link to="/catalog" className="px-6 py-3 bg-green-600 text-white rounded shadow hover:bg-green-700 transition">
        Ver Catálogo
      </Link>
    </section>
  )
}
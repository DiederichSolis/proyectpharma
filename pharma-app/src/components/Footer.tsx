import React from 'react'
import { Link } from 'react-router-dom'

export const Footer: React.FC = () => (
  <footer className="bg-gray-100 border-t mt-10">
    <div className="container mx-auto px-4 py-6 flex flex-col md:flex-row items-center justify-between">
      <p className="text-gray-600 text-sm">© {new Date().getFullYear()} MiPharma. Todos los derechos reservados.</p>
      <ul className="flex space-x-4 mt-4 md:mt-0">
        <li><Link to="/terms" className="text-gray-600 hover:text-gray-900 text-sm">Términos</Link></li>
        <li><Link to="/privacy" className="text-gray-600 hover:text-gray-900 text-sm">Privacidad</Link></li>
        <li><Link to="/contact" className="text-gray-600 hover:text-gray-900 text-sm">Contacto</Link></li>
      </ul>
    </div>
  </footer>
)
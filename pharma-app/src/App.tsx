import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import  {Navbar} from '@components/Navbar'
import {Footer} from '@components/Footer'
import Landing from '@pages/Landing'
import Catalog from '@pages/Catalog'

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/catalog" element={<Catalog />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  )
}
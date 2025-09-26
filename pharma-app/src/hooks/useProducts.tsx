// src/hooks/useProducts.ts
import { useState, useEffect } from 'react'
import { supabase } from '../lib/supaBaseclient'
import type { Product } from '../types/Product'
import type { PostgrestError } from '@supabase/supabase-js'

export function useProducts() {
  const [items, setItems]       = useState<Product[]>([])
  const [loading, setLoading]   = useState<boolean>(true)
  const [error, setError]       = useState<PostgrestError | null>(null)

  useEffect(() => {
    const fetchProducts = async () => {
      // 1) Llamada sin genéricos en from()
      const { data, error: fetchError } = await supabase
        .from('producto')
        .select('*') 

      // 2) Manejamos el error
      if (fetchError) {
        setError(fetchError)
      } else {
        // 3) Casteamos data al tipo que esperamos
        setItems(data as Product[] ?? [])
      }
      setLoading(false)
    }

    fetchProducts()
  }, [])

  return { items, loading, error }
}
export interface Product {
    id: string
    nombre: string
    id_categoria: number
    descripcion: string | null
    indicaciones: string | null
    url: string | null
    sabor?: string | null
}  
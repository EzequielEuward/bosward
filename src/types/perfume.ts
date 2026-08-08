export type PerfumeGender = 'hombre' | 'mujer' | 'unisex'
export type PerfumeType = 'original' | 'replica'
export type ContainerMaterial = 'vidrio' | 'plastico'

export interface Perfume {
    id: string
    slug?: string
    name: string
    brand: string
    description: string
    price: number
    type: PerfumeType | string
    gender: PerfumeGender | string
    aromas: string[]
    containerMaterial: ContainerMaterial | string
    size: string
    stock: number
    imageUrl: string
    secondaryImageUrl?: string
}

export interface CreatePerfumeRequest {
    name: string
    brand: string
    description: string
    price: number
    type?: PerfumeType | string
    gender?: PerfumeGender | string
    aromas?: string[]
    containerMaterial?: ContainerMaterial | string
    size?: string
    stock: number
    imageUrl?: string
    secondaryImageUrl?: string
}

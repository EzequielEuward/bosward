export type Product = {
    id: string
    name: string
    brand: string
    price: number
    originalPrice?: number
    category: "hombre" | "mujer" | "unisex"
    type: "original" | "replica"
    family: "citrico" | "floral" | "amaderado" | "oriental" | "fresco" | "aromatico"
    image: string
    images: string[]
    description: string
    topNotes: string[]
    heartNotes: string[]
    baseNotes: string[]
    size: string
    equivalentTo?: string
    rating: number
    reviews: number
    inStock: boolean
}

export const products: Product[] = [
    {
        id: "1",
        name: "Noir Absolu",
        brand: "WARD",
        price: 189,
        category: "hombre",
        type: "original",
        family: "amaderado",
        image: "/images/perfume-1.jpg",
        images: ["/images/perfume-1.jpg", "/images/perfume-6.jpg"],
        description: "Una fragancia audaz y sofisticada que combina la intensidad del oud con la calidez del ambar. Creada para el hombre que domina cada habitacion en la que entra.",
        topNotes: ["Bergamota", "Pimienta negra", "Azafran"],
        heartNotes: ["Oud", "Rosa de Damasco", "Iris"],
        baseNotes: ["Ambar", "Vetiver", "Almizcle"],
        size: "100ml EDP",
        rating: 4.8,
        reviews: 124,
        inStock: true,
    },
    {
        id: "2",
        name: "Fleur de Nuit",
        brand: "WARD",
        price: 165,
        category: "mujer",
        type: "original",
        family: "floral",
        image: "/images/perfume-2.jpg",
        images: ["/images/perfume-2.jpg", "/images/perfume-5.jpg"],
        description: "Un bouquet nocturno de flores exoticas que envuelve con misterio y elegancia. Pensada para la mujer que deja una estela inolvidable.",
        topNotes: ["Pera", "Mandarina", "Pimienta rosa"],
        heartNotes: ["Jazmin sambac", "Tuberosa", "Ylang-ylang"],
        baseNotes: ["Pachuli", "Vainilla", "Sandalo"],
        size: "75ml EDP",
        rating: 4.9,
        reviews: 89,
        inStock: true,
    },
    {
        id: "3",
        name: "Eclat Moderne",
        brand: "WARD",
        price: 145,
        category: "unisex",
        type: "original",
        family: "citrico",
        image: "/images/perfume-3.jpg",
        images: ["/images/perfume-3.jpg", "/images/perfume-8.jpg"],
        description: "Frescura contemporanea que trasciende generos. Una composicion luminosa y vibrante para quienes buscan autenticidad sin fronteras.",
        topNotes: ["Limon de Amalfi", "Pomelo", "Jengibre"],
        heartNotes: ["Te verde", "Neroli", "Cardamomo"],
        baseNotes: ["Cedro", "Almizcle blanco", "Ambar gris"],
        size: "100ml EDT",
        rating: 4.7,
        reviews: 67,
        inStock: true,
    },
    {
        id: "4",
        name: "Ombre Royale",
        brand: "WARD",
        price: 210,
        category: "hombre",
        type: "original",
        family: "oriental",
        image: "/images/perfume-4.jpg",
        images: ["/images/perfume-4.jpg", "/images/perfume-1.jpg"],
        description: "La realeza hecha fragancia. Un perfume opulento con especias orientales y maderas preciosas que evoca palacios y noches estrelladas.",
        topNotes: ["Canela", "Nuez moscada", "Incienso"],
        heartNotes: ["Oud", "Rosa turca", "Ambar"],
        baseNotes: ["Sandalo", "Benjui", "Tonka"],
        size: "100ml Parfum",
        rating: 4.9,
        reviews: 156,
        inStock: true,
    },
    {
        id: "5",
        name: "Petale Rose",
        brand: "WARD",
        price: 175,
        category: "mujer",
        type: "original",
        family: "floral",
        image: "/images/perfume-5.jpg",
        images: ["/images/perfume-5.jpg", "/images/perfume-2.jpg"],
        description: "Una declaracion de feminidad en su forma mas pura. Petalos de rosa envueltos en un velo de almizcle y maderas blancas.",
        topNotes: ["Lychee", "Rosa centifolia", "Frambuesa"],
        heartNotes: ["Peonia", "Magnolia", "Flor de loto"],
        baseNotes: ["Almizcle", "Cedro blanco", "Ambroxan"],
        size: "50ml EDP",
        rating: 4.6,
        reviews: 43,
        inStock: true,
    },
    {
        id: "6",
        name: "Cuir Sauvage",
        brand: "WARD",
        price: 59,
        originalPrice: 195,
        category: "hombre",
        type: "replica",
        family: "amaderado",
        image: "/images/perfume-6.jpg",
        images: ["/images/perfume-6.jpg", "/images/perfume-1.jpg"],
        description: "Replica premium inspirada en las mejores fragancias amaderadas masculinas. Misma piramide olfativa, calidad excepcional a un precio accesible.",
        topNotes: ["Bergamota", "Pimienta de Sichuan"],
        heartNotes: ["Cuero", "Oud sintetico", "Geranio"],
        baseNotes: ["Vetiver", "Cedro", "Almizcle"],
        size: "100ml EDP",
        equivalentTo: "Ombre Nomade - Louis Vuitton",
        rating: 4.5,
        reviews: 234,
        inStock: true,
    },
    {
        id: "7",
        name: "Brisa Dorada",
        brand: "WARD",
        price: 49,
        originalPrice: 165,
        category: "unisex",
        type: "replica",
        family: "fresco",
        image: "/images/perfume-7.jpg",
        images: ["/images/perfume-7.jpg", "/images/perfume-3.jpg"],
        description: "Inspirada en las fragancias frescas mas iconicas. Perfecta para el uso diario con una duracion sorprendente.",
        topNotes: ["Menta", "Manzana verde", "Bergamota"],
        heartNotes: ["Te blanco", "Salvia", "Lavanda"],
        baseNotes: ["Cedro", "Almizcle", "Ambar"],
        size: "100ml EDT",
        equivalentTo: "Acqua di Gio Profondo - Giorgio Armani",
        rating: 4.4,
        reviews: 312,
        inStock: true,
    },
    {
        id: "8",
        name: "Nuit Eternelle",
        brand: "WARD",
        price: 55,
        originalPrice: 180,
        category: "mujer",
        type: "replica",
        family: "oriental",
        image: "/images/perfume-8.jpg",
        images: ["/images/perfume-8.jpg", "/images/perfume-5.jpg"],
        description: "Replica premium de una de las fragancias femeninas mas deseadas del mundo. Sensualidad y misterio en cada gota.",
        topNotes: ["Mandarina", "Pimienta rosa", "Azafran"],
        heartNotes: ["Jazmin", "Rosa", "Cafe"],
        baseNotes: ["Vainilla", "Pachuli", "Cachemira"],
        size: "100ml EDP",
        equivalentTo: "Black Opium - Yves Saint Laurent",
        rating: 4.6,
        reviews: 187,
        inStock: true,
    },
]

export const familyLabels: Record<Product["family"], string> = {
    citrico: "Citrico",
    floral: "Floral",
    amaderado: "Amaderado",
    oriental: "Oriental",
    fresco: "Fresco",
    aromatico: "Aromatico",
}

export const categoryLabels: Record<Product["category"], string> = {
    hombre: "Hombre",
    mujer: "Mujer",
    unisex: "Unisex",
}

export const typeLabels: Record<Product["type"], string> = {
    original: "Original",
    replica: "Replica Premium",
}

export function getProductById(id: string): Product | undefined {
    return products.find((p) => p.id === id)
}

export function filterProducts(filters: {
    category?: Product["category"][]
    type?: Product["type"][]
    family?: Product["family"][]
    search?: string
}): Product[] {
    return products.filter((p) => {
        if (filters.category && filters.category.length > 0 && !filters.category.includes(p.category)) return false
        if (filters.type && filters.type.length > 0 && !filters.type.includes(p.type)) return false
        if (filters.family && filters.family.length > 0 && !filters.family.includes(p.family)) return false
        if (filters.search) {
            const s = filters.search.toLowerCase()
            return (
                p.name.toLowerCase().includes(s) ||
                p.brand.toLowerCase().includes(s) ||
                p.description.toLowerCase().includes(s)
            )
        }
        return true
    })
}

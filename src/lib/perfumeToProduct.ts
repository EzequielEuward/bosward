import type { Product } from '@/data/products'
import type { Perfume } from '@/types/perfume'

const PLACEHOLDER = 'https://placehold.co/600x600?text=WARD'

/** Adapta un Perfume (modelo real del backend) a la forma Product que usa el storefront. */
export function perfumeToProduct(p: Perfume): Product {
    const price = Number(p.price) || 0
    const sizeMl = parseInt(String(p.size ?? ''), 10) || 100
    const aromas = Array.isArray(p.aromas) ? p.aromas : []
    const gender = (p.gender ?? '').toLowerCase()
    const category = (['hombre', 'mujer', 'unisex'].includes(gender) ? gender : 'unisex') as Product['category']
    const type: Product['type'] = p.type === 'replica' ? 'replica' : 'original'

    return {
        id: p.id,
        name: p.name,
        brand: p.brand,
        type,
        category,
        family: '',
        concentration: 'Eau de Parfum',
        description: p.description ?? '',
        price,
        sizes: [{ ml: sizeMl, price }],
        notes: {
            top: aromas.slice(0, 3),
            heart: aromas.slice(3, 6),
            base: aromas.slice(6, 9),
        },
        rating: 0,
        reviewCount: 0,
        image: p.imageUrl || PLACEHOLDER,
        images: p.imageUrl ? [p.imageUrl] : [PLACEHOLDER],
        bestseller: false,
        new: false,
    }
}

/**
 * Devuelve hasta `limit` productos (opcionalmente filtrando por tipo) en una sola
 * pasada con corte temprano: no recorre todo el array ni crea arrays intermedios.
 */
export function toProductList(
    perfumes: Perfume[] | undefined,
    opts: { type?: 'original' | 'replica'; limit?: number } = {},
): Product[] {
    const result: Product[] = []
    if (!perfumes) return result
    const limit = opts.limit ?? Number.POSITIVE_INFINITY

    for (const p of perfumes) {
        const type = p.type === 'replica' ? 'replica' : 'original'
        if (opts.type && type !== opts.type) continue
        result.push(perfumeToProduct(p))
        if (result.length >= limit) break
    }

    return result
}

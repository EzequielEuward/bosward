import type { Product } from '@/data/products';
import type { Perfume } from '@/types/perfume';

const PLACEHOLDER = 'https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&q=80&w=800';

export const DEFAULT_FALLBACK_PRODUCTS: Product[] = [
  {
    id: 'fallback-1',
    name: 'Baccarat Rouge 540',
    brand: 'Maison Francis Kurkdjian',
    type: 'original',
    category: 'unisex',
    family: 'Oriental',
    concentration: 'Extrait de Parfum',
    description: 'Una firma aromática densa y luminosa con notas de jazmín, azafrán y madera de cedro.',
    price: 320,
    sizes: [{ ml: 70, price: 320 }, { ml: 200, price: 610 }],
    notes: {
      top: ['Azafrán', 'Jazmín de Egipto'],
      heart: ['Amberwood', 'Ámbar gris'],
      base: ['Resina de abeto', 'Cedro'],
    },
    rating: 4.9,
    reviewCount: 128,
    image: 'https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&q=80&w=800',
    images: ['https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&q=80&w=800'],
    bestseller: true,
    new: false,
  },
  {
    id: 'fallback-2',
    name: 'Aventus VIP Luxe',
    brand: 'WARD Replicas',
    type: 'replica',
    inspiredBy: 'Aventus - Creed',
    category: 'hombre',
    family: 'Amaderado',
    concentration: 'Eau de Parfum',
    description: 'Réplica premium con el emblemático contraste de piña fresca, abedul ahumado y almizcle.',
    price: 45,
    sizes: [{ ml: 100, price: 45 }],
    notes: {
      top: ['Piña', 'Bergamota', 'Manzana'],
      heart: ['Abedul', 'Pachulí', 'Jazmín'],
      base: ['Almizcle', 'Liquen de roble', 'Vainilla'],
    },
    rating: 4.8,
    reviewCount: 95,
    image: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&q=80&w=800',
    images: ['https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&q=80&w=800'],
    bestseller: true,
    new: true,
  },
  {
    id: 'fallback-3',
    name: 'Oud Wood Alternative',
    brand: 'WARD Replicas',
    type: 'replica',
    inspiredBy: 'Oud Wood - Tom Ford',
    category: 'unisex',
    family: 'Amaderado',
    concentration: 'Eau de Parfum',
    description: 'Rara madera de oud, palo de rosa de Brasil y cardamomo en una mezcla exótica e intensa.',
    price: 48,
    sizes: [{ ml: 100, price: 48 }],
    notes: {
      top: ['Cardamomo', 'Palo de rosa'],
      heart: ['Madera de Oud', 'Sándalo'],
      base: ['Vetiver', 'Habas tonka', 'Ámbar'],
    },
    rating: 4.9,
    reviewCount: 110,
    image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&q=80&w=800',
    images: ['https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&q=80&w=800'],
    bestseller: true,
    new: false,
  },
  {
    id: 'fallback-4',
    name: 'Bleu de Noir',
    brand: 'Chanel',
    type: 'original',
    category: 'hombre',
    family: 'Fresco',
    concentration: 'Eau de Parfum',
    description: 'Un elogio a la libertad masculina con acorde amaderado aromático y fondo cautivador.',
    price: 165,
    sizes: [{ ml: 100, price: 165 }],
    notes: {
      top: ['Limón', 'Menta', 'Pimienta rosa'],
      heart: ['Jengibre', 'Iso E Super', 'Nuez moscada'],
      base: ['Incienso', 'Vetiver', 'Cedro'],
    },
    rating: 4.7,
    reviewCount: 210,
    image: 'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?auto=format&fit=crop&q=80&w=800',
    images: ['https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?auto=format&fit=crop&q=80&w=800'],
    bestseller: true,
    new: false,
  },
  {
    id: 'fallback-5',
    name: 'Sauvage Elixir Edition',
    brand: 'Dior',
    type: 'original',
    category: 'hombre',
    family: 'Especiado',
    concentration: 'Parfum',
    description: 'Un perfume de una concentración nocturna extraordinaria empapado en el frescor emblemático de Sauvage.',
    price: 210,
    sizes: [{ ml: 60, price: 210 }],
    notes: {
      top: ['Canela', 'Nuez moscada', 'Cardamomo'],
      heart: ['Lavanda'],
      base: ['Regaliz', 'Sándalo', 'Ámbar'],
    },
    rating: 4.9,
    reviewCount: 340,
    image: 'https://images.unsplash.com/photo-1590736969955-71cc94901144?auto=format&fit=crop&q=80&w=800',
    images: ['https://images.unsplash.com/photo-1590736969955-71cc94901144?auto=format&fit=crop&q=80&w=800'],
    bestseller: true,
    new: false,
  },
  {
    id: 'fallback-6',
    name: 'Black Opium Alternative',
    brand: 'WARD Replicas',
    type: 'replica',
    inspiredBy: 'Black Opium - YSL',
    category: 'mujer',
    family: 'Oriental',
    concentration: 'Eau de Parfum',
    description: 'Perfume contrastante de café negro adictivo y sensuales flores blancas.',
    price: 42,
    sizes: [{ ml: 100, price: 42 }],
    notes: {
      top: ['Pera', 'Flor de azahar', 'Pimienta rosa'],
      heart: ['Café', 'Jazmín', 'Almendra amarga'],
      base: ['Vainilla', 'Pachulí', 'Cedro'],
    },
    rating: 4.8,
    reviewCount: 160,
    image: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&q=80&w=800',
    images: ['https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&q=80&w=800'],
    bestseller: true,
    new: false,
  },
];

/** Adapta un Perfume (modelo real del backend) a la forma Product que usa el storefront. */
export function perfumeToProduct(p: Perfume): Product {
  const price = Number(p.price) || 0;
  const sizeMl = parseInt(String(p.size ?? ''), 10) || 100;
  const aromas = Array.isArray(p.aromas) ? p.aromas : [];
  const gender = (p.gender ?? '').toLowerCase();
  const category = (['hombre', 'mujer', 'unisex'].includes(gender) ? gender : 'unisex') as Product['category'];
  const type: Product['type'] = p.type === 'replica' ? 'replica' : 'original';

  return {
    id: p.id,
    slug: p.slug || p.id,
    name: p.name,
    brand: p.brand,
    type,
    category,
    family: 'Aromático',
    concentration: 'Eau de Parfum',
    description: p.description ?? '',
    price,
    sizes: [{ ml: sizeMl, price }],
    notes: {
      top: aromas.slice(0, 3),
      heart: aromas.slice(3, 6),
      base: aromas.slice(6, 9),
    },
    rating: 4.8,
    reviewCount: 42,
    image: p.imageUrl || PLACEHOLDER,
    secondaryImage: p.secondaryImageUrl || undefined,
    images: p.imageUrl
      ? (p.secondaryImageUrl ? [p.imageUrl, p.secondaryImageUrl] : [p.imageUrl])
      : [PLACEHOLDER],
    bestseller: true,
    new: false,
    aromas: p.aromas,
  };
}

/**
 * Devuelve hasta `limit` productos (opcionalmente filtrando por tipo).
 * Si la lista de backend viene vacía o no ha cargado, retorna los productos fallback por defecto.
 */
export function toProductList(
  perfumes: Perfume[] | undefined,
  opts: { type?: 'original' | 'replica'; limit?: number } = {},
): Product[] {
  const limit = opts.limit ?? Number.POSITIVE_INFINITY;

  if (perfumes && perfumes.length > 0) {
    const result: Product[] = [];
    for (const p of perfumes) {
      const type = p.type === 'replica' ? 'replica' : 'original';
      if (opts.type && type !== opts.type) continue;
      result.push(perfumeToProduct(p));
      if (result.length >= limit) break;
    }
    if (result.length > 0) return result;
  }

  // Fallback if DB perfumes is empty or not loaded yet
  const fallbacks = DEFAULT_FALLBACK_PRODUCTS.filter((p) => !opts.type || p.type === opts.type);
  return fallbacks.slice(0, limit);
}

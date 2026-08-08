import { createFileRoute } from '@tanstack/react-router'
import { z } from 'zod'
import CatalogComponent from '@/components/catalog/CatalogComponent'

const catalogSearchSchema = z.object({
  type: z.enum(['original', 'replica']).optional(),
  category: z.string().optional(),
  brand: z.string().optional(),
  family: z.string().optional(),
  tag: z.string().optional(),
  sort: z.enum(['price_asc', 'price_desc', 'rating', 'name']).optional(),
  q: z.string().optional(),
  min: z.coerce.number().optional(),
  max: z.coerce.number().optional(),
  page: z.coerce.number().optional(),
})

export const Route = createFileRoute('/catalogo')({
  validateSearch: (search) => catalogSearchSchema.parse(search),
  component: CatalogRoute,
})

function CatalogRoute() {
  const search = Route.useSearch()
  return <CatalogComponent pathCategory={search.category} searchParams={search} />
}

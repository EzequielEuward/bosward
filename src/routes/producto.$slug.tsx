import { createFileRoute } from '@tanstack/react-router'
import ProductDetailComponent from '@/components/products/ProductDetailComponent'

export const Route = createFileRoute('/producto/$slug')({
  component: ProductSlugRoute,
})

function ProductSlugRoute() {
  const { slug } = Route.useParams()
  return <ProductDetailComponent targetSlugOrId={slug} />
}

import { createFileRoute } from '@tanstack/react-router'
import ProductDetailComponent from '@/components/products/ProductDetailComponent'

export const Route = createFileRoute('/producto/$productId')({
  component: ProductIdRoute,
})

function ProductIdRoute() {
  const { productId } = Route.useParams()
  return <ProductDetailComponent targetSlugOrId={productId} />
}

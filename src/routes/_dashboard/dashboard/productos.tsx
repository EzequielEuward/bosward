import { createFileRoute } from '@tanstack/react-router'
import ProductsPage from '@/components/dashboard/products/ProductsPage'

export const Route = createFileRoute('/_dashboard/dashboard/productos')({
  component: RouteComponent,
})

function RouteComponent() {
  return <ProductsPage />
}

import { createFileRoute } from '@tanstack/react-router'
import OrdersPage from '@/components/dashboard/OrdersPage'

export const Route = createFileRoute('/_dashboard/dashboard/orders')({
  component: OrdersPage,
})

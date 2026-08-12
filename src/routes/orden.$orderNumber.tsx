import { createFileRoute } from '@tanstack/react-router'
import OrderTrackingPage from '@/components/orders/OrderTrackingPage'

export const Route = createFileRoute('/orden/$orderNumber')({
    component: OrderTrackingPage,
})

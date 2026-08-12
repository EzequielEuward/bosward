import { createFileRoute } from '@tanstack/react-router'
import ShippingManagement from '@/components/dashboard/ShippingManagement'

export const Route = createFileRoute('/_dashboard/dashboard/shipping')({
    component: ShippingManagement,
})

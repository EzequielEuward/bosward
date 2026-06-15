import { createFileRoute } from '@tanstack/react-router'
import StockPage from '@/components/dashboard/StockPage'

export const Route = createFileRoute('/_dashboard/dashboard/stock')({
  component: StockPage,
})

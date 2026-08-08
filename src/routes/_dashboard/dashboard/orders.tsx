import { createFileRoute } from '@tanstack/react-router';
import { UserOrdersPage } from '@/components/user/UserOrdersPage';

export const Route = createFileRoute('/_dashboard/dashboard/orders')({
  component: UserOrdersPage,
});

import { createFileRoute } from '@tanstack/react-router';
import { CategoryManagerPage } from '@/components/dashboard/categories/CategoryManagerPage';

export const Route = createFileRoute('/_dashboard/dashboard/categories')({
  component: CategoryManagerPage,
});

import { createFileRoute } from '@tanstack/react-router';
import { FilterManagerPage } from '@/components/dashboard/filters/FilterManagerPage';

export const Route = createFileRoute('/_dashboard/dashboard/filters')({
  component: FilterManagerPage,
});

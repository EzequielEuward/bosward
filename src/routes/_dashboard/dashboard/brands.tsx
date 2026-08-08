import { createFileRoute } from '@tanstack/react-router';
import { BrandManagerPage } from '@/components/dashboard/brands/BrandManagerPage';

export const Route = createFileRoute('/_dashboard/dashboard/brands')({
  component: BrandManagerPage,
});

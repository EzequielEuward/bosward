import { createFileRoute } from '@tanstack/react-router';
import ImageManagerPage from '@/components/dashboard/images/ImageManagerPage';

export const Route = createFileRoute('/_dashboard/dashboard/images')({
  component: ImageManagerPage,
});

import { createFileRoute } from '@tanstack/react-router';
import { ContentManagerPage } from '@/components/dashboard/content/ContentManagerPage';

export const Route = createFileRoute('/_dashboard/dashboard/content')({
  component: ContentManagerPage,
});

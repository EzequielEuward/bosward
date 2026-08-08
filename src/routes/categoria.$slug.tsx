import { createFileRoute } from '@tanstack/react-router';
import { UnifiedListingPage } from '@/components/catalog/UnifiedListingPage';

export const Route = createFileRoute('/categoria/$slug')({
  component: CategorySlugRoute,
});

function CategorySlugRoute() {
  const { slug } = Route.useParams();
  return <UnifiedListingPage mode="category" slug={slug} />;
}

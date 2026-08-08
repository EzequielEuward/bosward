import { createFileRoute } from '@tanstack/react-router';
import { UnifiedListingPage } from '@/components/catalog/UnifiedListingPage';

export const Route = createFileRoute('/marca/$slug')({
  component: MarcaSlugRoute,
});

function MarcaSlugRoute() {
  const { slug } = Route.useParams();
  return <UnifiedListingPage mode="brand" slug={slug} />;
}

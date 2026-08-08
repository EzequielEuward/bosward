import { createFileRoute } from '@tanstack/react-router';
import { UnifiedListingPage } from '@/components/catalog/UnifiedListingPage';

const RESERVED_SYSTEM_ROUTES = [
  'catalogo',
  'categoria',
  'marca',
  'producto',
  'login',
  'register',
  'dashboard',
  'faq',
  'quiz',
  'privacidad',
  'terminos',
  'wishlist',
];

export const Route = createFileRoute('/$brandSlug')({
  component: DirectBrandRoute,
});

function DirectBrandRoute() {
  const { brandSlug } = Route.useParams();

  // Avoid handling static system routes
  if (RESERVED_SYSTEM_ROUTES.includes(brandSlug.toLowerCase())) {
    return null;
  }

  return <UnifiedListingPage mode="brand" slug={brandSlug} />;
}

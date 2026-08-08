import { UnifiedListingPage } from '@/components/catalog/UnifiedListingPage';

export function BrandPageComponent({ brandSlug }: { brandSlug: string }) {
  return <UnifiedListingPage mode="brand" slug={brandSlug} />;
}

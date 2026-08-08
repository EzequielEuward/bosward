import { UnifiedListingPage } from '@/components/catalog/UnifiedListingPage';

export interface CatalogSearch {
  type?: 'original' | 'replica';
  brand?: string;
  family?: string;
  tag?: string;
  sort?: 'price_asc' | 'price_desc' | 'rating' | 'name';
  q?: string;
  min?: number;
  max?: number;
  page?: number;
}

interface CatalogComponentProps {
  pathCategory?: string;
  searchParams?: CatalogSearch;
}

export default function CatalogComponent({ pathCategory }: CatalogComponentProps) {
  if (pathCategory) {
    const segments = pathCategory.split('/').filter(Boolean);
    const slug = segments[segments.length - 1];
    return <UnifiedListingPage mode="category" slug={slug} />;
  }

  return <UnifiedListingPage mode="catalog" />;
}

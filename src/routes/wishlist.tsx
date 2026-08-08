import { createFileRoute } from '@tanstack/react-router';
import { WishlistPage } from '@/components/user/WishlistPage';

export const Route = createFileRoute('/wishlist')({
  component: WishlistPage,
});

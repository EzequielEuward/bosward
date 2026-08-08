import { apiClient } from '@/lib/axios';
import type { Perfume } from '@/types/perfume';

export interface WishlistItemResponse {
  id: string;
  createdAt: string;
  perfume: Perfume;
}

export async function getWishlistApi(): Promise<WishlistItemResponse[]> {
  const response = await apiClient.get<WishlistItemResponse[]>('/wishlist');
  return response.data;
}

export async function addToWishlistApi(perfumeId: string): Promise<WishlistItemResponse> {
  const response = await apiClient.post<WishlistItemResponse>(`/wishlist/${perfumeId}`);
  return response.data;
}

export async function removeFromWishlistApi(perfumeId: string): Promise<void> {
  await apiClient.delete(`/wishlist/${perfumeId}`);
}

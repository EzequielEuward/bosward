import { apiClient } from '@/lib/axios';

export interface CategoryItem {
  id: string;
  name: string;
  slug: string;
  description?: string;
  bannerUrl?: string;
  bgColor?: string;
  imageUrl?: string;
  icon?: string;
  parentId?: string;
  isActive: boolean;
  sortOrder: number;
  seoTitle?: string;
  seoDescription?: string;
  createdAt?: string;
  updatedAt?: string;
}

export type CreateCategoryPayload = Omit<CategoryItem, 'id' | 'createdAt' | 'updatedAt'>;

export async function getCategoriesApi(): Promise<CategoryItem[]> {
  const response = await apiClient.get<CategoryItem[]>('/categories');
  return response.data;
}

export async function getCategoryBySlugApi(slug: string): Promise<CategoryItem> {
  const response = await apiClient.get<CategoryItem>(`/categories/${slug}`);
  return response.data;
}

export async function createCategoryApi(payload: Partial<CreateCategoryPayload>): Promise<CategoryItem> {
  const response = await apiClient.post<CategoryItem>('/categories', payload);
  return response.data;
}

export async function updateCategoryApi(id: string, payload: Partial<CreateCategoryPayload>): Promise<CategoryItem> {
  const response = await apiClient.patch<CategoryItem>(`/categories/${id}`, payload);
  return response.data;
}

export async function deleteCategoryApi(id: string): Promise<void> {
  await apiClient.delete(`/categories/${id}`);
}

export async function reorderCategoriesApi(items: { id: string; sortOrder: number }[]): Promise<void> {
  await apiClient.patch('/categories/reorder', items);
}

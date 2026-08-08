import { apiClient } from '@/lib/axios';

export interface StoreFilterConfig {
  id?: string;
  key: string;
  label: string;
  isEnabled: boolean;
  sortOrder: number;
}

export interface FilterListOption {
  id?: string;
  name?: string;
  slug?: string;
  value?: string;
  label?: string;
  count: number;
}

export interface AvailableFilterGroup {
  key: string;
  label: string;
  type: 'list' | 'range';
  options?: FilterListOption[];
  min?: number;
  max?: number;
}

export async function getStoreFiltersApi(): Promise<StoreFilterConfig[]> {
  const { data } = await apiClient.get<StoreFilterConfig[]>('/store-filters');
  return data;
}

export async function getAvailableProductFiltersApi(): Promise<AvailableFilterGroup[]> {
  const { data } = await apiClient.get<AvailableFilterGroup[]>('/store-filters/available');
  return data;
}

export async function updateStoreFiltersApi(filters: StoreFilterConfig[]): Promise<StoreFilterConfig[]> {
  const { data } = await apiClient.put<StoreFilterConfig[]>('/store-filters', filters);
  return data;
}

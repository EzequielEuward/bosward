import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  getStoreFiltersApi,
  getAvailableProductFiltersApi,
  updateStoreFiltersApi,
  type StoreFilterConfig,
} from '@/api/store-filters.api';

export function useStoreFilters() {
  return useQuery({
    queryKey: ['store-filters'],
    queryFn: getStoreFiltersApi,
  });
}

export function useAvailableFilters() {
  return useQuery({
    queryKey: ['available-filters'],
    queryFn: getAvailableProductFiltersApi,
  });
}

export function useUpdateStoreFilters() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (filters: StoreFilterConfig[]) => updateStoreFiltersApi(filters),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['store-filters'] });
      queryClient.invalidateQueries({ queryKey: ['available-filters'] });
    },
  });
}

import { useQuery } from '@tanstack/react-query'
import { getAllBrandsApi } from '@/api/brands.api'

export function useBrands() {
  return useQuery({
    queryKey: ['brands'],
    queryFn: getAllBrandsApi,
    staleTime: 1000 * 60 * 10,
  })
}

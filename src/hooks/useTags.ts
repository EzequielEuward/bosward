import { useQuery } from '@tanstack/react-query'
import { getAllTagsApi } from '@/api/tags.api'

export function useTags() {
  return useQuery({
    queryKey: ['tags'],
    queryFn: getAllTagsApi,
    staleTime: 1000 * 60 * 10,
  })
}

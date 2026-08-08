import { apiClient } from '@/lib/axios'

export interface Tag {
  id: string
  name: string
  slug: string
}

export async function getAllTagsApi(): Promise<Tag[]> {
  const { data } = await apiClient.get<Tag[]>('/tags')
  return data
}

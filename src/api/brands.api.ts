import { apiClient } from '@/lib/axios'

export interface Brand {
  id: string
  name: string
  slug: string
  logo?: string
  bannerUrl?: string
  bgColor?: string
  description?: string
  isActive?: boolean
}

export type CreateBrandPayload = Omit<Brand, 'id'>

export async function getAllBrandsApi(): Promise<Brand[]> {
  const { data } = await apiClient.get<Brand[]>('/brands')
  return data
}

export async function getBrandBySlugApi(slug: string): Promise<Brand> {
  const { data } = await apiClient.get<Brand>(`/brands/${slug}`)
  return data
}

export async function createBrandApi(payload: Partial<CreateBrandPayload>): Promise<Brand> {
  const { data } = await apiClient.post<Brand>('/brands', payload)
  return data
}

export async function updateBrandApi(id: string, payload: Partial<CreateBrandPayload>): Promise<Brand> {
  const { data } = await apiClient.patch<Brand>(`/brands/${id}`, payload)
  return data
}

export async function deleteBrandApi(id: string): Promise<void> {
  await apiClient.delete(`/brands/${id}`)
}

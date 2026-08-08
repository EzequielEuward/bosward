import { apiClient } from '@/lib/axios'
import type { Perfume, CreatePerfumeRequest } from '@/types/perfume'

export async function getPerfumesApi(): Promise<Perfume[]> {
    const response = await apiClient.get<Perfume[]>('/perfumes')
    return response.data
}

export async function getPerfumeByIdApi(id: string): Promise<Perfume> {
    const response = await apiClient.get<Perfume>(`/perfumes/${id}`)
    return response.data
}

export async function getPerfumeBySlugApi(slug: string): Promise<Perfume> {
    const response = await apiClient.get<Perfume>(`/perfumes/slug/${slug}`)
    return response.data
}

export async function createPerfumeApi(data: CreatePerfumeRequest): Promise<Perfume> {
    const response = await apiClient.post<Perfume>('/perfumes', data)
    return response.data
}

export async function updatePerfumeApi(id: string, data: Partial<CreatePerfumeRequest>): Promise<Perfume> {
    const response = await apiClient.patch<Perfume>(`/perfumes/${id}`, data)
    return response.data
}

export async function deletePerfumeApi(id: string): Promise<void> {
    await apiClient.delete(`/perfumes/${id}`)
}

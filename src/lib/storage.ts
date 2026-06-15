import { apiClient } from './axios'

export interface StoredFile {
    name: string
    url: string
    fullPath: string
}

interface MediaResponse {
    name: string
    url: string
    publicId: string
}

export async function uploadFile(file: File): Promise<StoredFile> {
    const formData = new FormData()
    formData.append('file', file)
    const { data } = await apiClient.post<MediaResponse>('/media/upload', formData)
    return { name: data.name, url: data.url, fullPath: data.publicId }
}

export async function listFiles(): Promise<StoredFile[]> {
    const { data } = await apiClient.get<MediaResponse[]>('/media')
    return data.map((f) => ({ name: f.name, url: f.url, fullPath: f.publicId }))
}

export async function deleteFile(fullPath: string): Promise<void> {
    await apiClient.delete('/media', { params: { publicId: fullPath } })
}

export async function uploadImage(file: File): Promise<string> {
    const uploaded = await uploadFile(file)
    return uploaded.url
}

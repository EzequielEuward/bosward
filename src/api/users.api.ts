import { apiClient } from '@/lib/axios'
import type { User } from '@/types/auth'

export async function getUsersApi(): Promise<User[]> {
    const response = await apiClient.get<User[]>('/users')
    return response.data
}

export async function getUserByIdApi(id: string): Promise<User> {
    const response = await apiClient.get<User>(`/users/${id}`)
    return response.data
}

export async function createUserApi(data: Partial<User> & { password?: string }): Promise<User> {
    const response = await apiClient.post<User>('/users', data)
    return response.data
}

export async function updateUserRoleApi(id: string, role: string): Promise<User> {
    const response = await apiClient.patch<User>(`/users/${id}/role`, { role })
    return response.data
}

export async function deleteUserApi(id: string): Promise<void> {
    await apiClient.delete(`/users/${id}`)
}

import { apiClient } from '@/lib/axios'

export interface CustomerProfile {
    id: string
    phone?: string
    documentId?: string
    addressLine?: string
    city?: string
    province?: string
    postalCode?: string
    country?: string
}

export async function getCustomerMeApi(): Promise<CustomerProfile> {
    const response = await apiClient.get<CustomerProfile>('/customers/me')
    return response.data
}

export async function updateCustomerMeApi(data: Partial<CustomerProfile>): Promise<CustomerProfile> {
    const response = await apiClient.patch<CustomerProfile>('/customers/me', data)
    return response.data
}

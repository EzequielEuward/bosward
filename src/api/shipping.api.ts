import { apiClient } from '@/lib/axios'
import type {
    CalculatedShippingOption,
    CreateShippingCompanyRequest,
    CreateShippingMethodRequest,
    ShippingCompany,
    ShippingMethod,
} from '@/types/shipping'

export async function calculateShippingApi(subtotal: number, postalCode?: string, province?: string): Promise<CalculatedShippingOption[]> {
    const response = await apiClient.post<CalculatedShippingOption[]>('/shipping/calculate', {
        subtotal,
        postalCode,
        province,
    })
    return response.data
}

export async function getPublicShippingMethodsApi(): Promise<CalculatedShippingOption[]> {
    const response = await apiClient.get<CalculatedShippingOption[]>('/shipping/public-methods')
    return response.data
}

export async function getShippingCompaniesApi(): Promise<ShippingCompany[]> {
    const response = await apiClient.get<ShippingCompany[]>('/shipping/companies')
    return response.data
}

export async function createShippingCompanyApi(data: CreateShippingCompanyRequest): Promise<ShippingCompany> {
    const response = await apiClient.post<ShippingCompany>('/shipping/companies', data)
    return response.data
}

export async function updateShippingCompanyApi(id: string, data: Partial<CreateShippingCompanyRequest>): Promise<ShippingCompany> {
    const response = await apiClient.patch<ShippingCompany>(`/shipping/companies/${id}`, data)
    return response.data
}

export async function deleteShippingCompanyApi(id: string): Promise<void> {
    await apiClient.delete(`/shipping/companies/${id}`)
}

export async function getShippingMethodsApi(): Promise<ShippingMethod[]> {
    const response = await apiClient.get<ShippingMethod[]>('/shipping/methods')
    return response.data
}

export async function createShippingMethodApi(data: CreateShippingMethodRequest): Promise<ShippingMethod> {
    const response = await apiClient.post<ShippingMethod>('/shipping/methods', data)
    return response.data
}

export async function updateShippingMethodApi(id: string, data: Partial<CreateShippingMethodRequest>): Promise<ShippingMethod> {
    const response = await apiClient.patch<ShippingMethod>(`/shipping/methods/${id}`, data)
    return response.data
}

export async function deleteShippingMethodApi(id: string): Promise<void> {
    await apiClient.delete(`/shipping/methods/${id}`)
}

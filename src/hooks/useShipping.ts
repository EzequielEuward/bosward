import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
    calculateShippingApi,
    createShippingCompanyApi,
    createShippingMethodApi,
    deleteShippingCompanyApi,
    deleteShippingMethodApi,
    getShippingCompaniesApi,
    getShippingMethodsApi,
    updateShippingCompanyApi,
    updateShippingMethodApi,
} from '@/api/shipping.api'
import type { CreateShippingCompanyRequest, CreateShippingMethodRequest } from '@/types/shipping'

export const shippingKeys = {
    all: ['shipping'] as const,
    companies: ['shipping', 'companies'] as const,
    methods: ['shipping', 'methods'] as const,
    calculation: (subtotal: number, postalCode?: string, province?: string) =>
        ['shipping', 'calculate', subtotal, postalCode, province] as const,
}

export function useCalculateShipping(subtotal: number, postalCode?: string, province?: string) {
    return useQuery({
        queryKey: shippingKeys.calculation(subtotal, postalCode, province),
        queryFn: () => calculateShippingApi(subtotal, postalCode, province),
        enabled: subtotal > 0,
    })
}

export function useShippingCompanies() {
    return useQuery({
        queryKey: shippingKeys.companies,
        queryFn: getShippingCompaniesApi,
    })
}

export function useShippingMethods() {
    return useQuery({
        queryKey: shippingKeys.methods,
        queryFn: getShippingMethodsApi,
    })
}

export function useCreateShippingCompany() {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (data: CreateShippingCompanyRequest) => createShippingCompanyApi(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: shippingKeys.companies })
        },
    })
}

export function useUpdateShippingCompany() {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: ({ id, data }: { id: string; data: Partial<CreateShippingCompanyRequest> }) =>
            updateShippingCompanyApi(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: shippingKeys.companies })
        },
    })
}

export function useDeleteShippingCompany() {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (id: string) => deleteShippingCompanyApi(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: shippingKeys.companies })
        },
    })
}

export function useCreateShippingMethod() {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (data: CreateShippingMethodRequest) => createShippingMethodApi(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: shippingKeys.methods })
        },
    })
}

export function useUpdateShippingMethod() {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: ({ id, data }: { id: string; data: Partial<CreateShippingMethodRequest> }) =>
            updateShippingMethodApi(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: shippingKeys.methods })
        },
    })
}

export function useDeleteShippingMethod() {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (id: string) => deleteShippingMethodApi(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: shippingKeys.methods })
        },
    })
}

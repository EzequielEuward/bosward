import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { getCustomerMeApi, updateCustomerMeApi, type CustomerProfile } from '@/api/customers.api'

export const customerKeys = {
    me: ['customer', 'me'] as const,
}

export function useCustomerMe(enabled: boolean = true) {
    return useQuery({
        queryKey: customerKeys.me,
        queryFn: getCustomerMeApi,
        enabled,
    })
}

export function useUpdateCustomerMe() {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (data: Partial<CustomerProfile>) => updateCustomerMeApi(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: customerKeys.me })
        },
    })
}

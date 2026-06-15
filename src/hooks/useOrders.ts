import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { createOrderApi, getOrdersApi, updateOrderStatusApi } from '@/api/orders.api'
import type { CreateOrderRequest, OrderStatus } from '@/types/order'

export const orderKeys = {
    all: ['orders'] as const,
    detail: (id: string) => ['orders', id] as const,
}

export function useOrders() {
    return useQuery({
        queryKey: orderKeys.all,
        queryFn: getOrdersApi,
    })
}

export function useCreateOrder() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: (data: CreateOrderRequest) => createOrderApi(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: orderKeys.all })
        },
    })
}

export function useUpdateOrderStatus() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: ({ id, status }: { id: string; status: OrderStatus }) => updateOrderStatusApi(id, status),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: orderKeys.all })
        },
    })
}

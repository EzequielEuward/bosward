import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
    createOrderApi,
    getMyOrdersApi,
    getOrdersApi,
    getOrderTrackingApi,
    updateOrderStatusApi,
    updateOrderTrackingApi,
} from '@/api/orders.api'
import type { CreateOrderRequest, OrderStatus, UpdateOrderTrackingRequest } from '@/types/order'

export const orderKeys = {
    all: ['orders'] as const,
    myOrders: ['orders', 'my-orders'] as const,
    tracking: (identifier: string) => ['orders', 'tracking', identifier] as const,
}

export function useOrders() {
    return useQuery({
        queryKey: orderKeys.all,
        queryFn: getOrdersApi,
    })
}

export function useMyOrders() {
    return useQuery({
        queryKey: orderKeys.myOrders,
        queryFn: getMyOrdersApi,
    })
}

export function useOrderTracking(identifier: string) {
    return useQuery({
        queryKey: orderKeys.tracking(identifier),
        queryFn: () => getOrderTrackingApi(identifier),
        enabled: Boolean(identifier),
    })
}

export function useCreateOrder() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: (data: CreateOrderRequest) => createOrderApi(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: orderKeys.all })
            queryClient.invalidateQueries({ queryKey: orderKeys.myOrders })
        },
    })
}

export function useUpdateOrderStatus() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: ({ id, status, note }: { id: string; status: OrderStatus; note?: string }) =>
            updateOrderStatusApi(id, status, note),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: orderKeys.all })
            queryClient.invalidateQueries({ queryKey: orderKeys.myOrders })
        },
    })
}

export function useUpdateOrderTracking() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: ({ id, data }: { id: string; data: UpdateOrderTrackingRequest }) =>
            updateOrderTrackingApi(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: orderKeys.all })
        },
    })
}

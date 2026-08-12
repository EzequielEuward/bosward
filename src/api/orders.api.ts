import { apiClient } from '@/lib/axios'
import type { Order, OrderStatus, CreateOrderRequest, UpdateOrderTrackingRequest } from '@/types/order'

export async function getOrdersApi(): Promise<Order[]> {
    const response = await apiClient.get<Order[]>('/orders')
    return response.data
}

export async function getMyOrdersApi(): Promise<Order[]> {
    const response = await apiClient.get<Order[]>('/orders/my-orders')
    return response.data
}

export async function getOrderTrackingApi(identifier: string): Promise<Order> {
    const response = await apiClient.get<Order>(`/orders/tracking/${identifier}`)
    return response.data
}

export async function createOrderApi(data: CreateOrderRequest): Promise<Order> {
    const response = await apiClient.post<Order>('/orders', data)
    return response.data
}

export async function updateOrderStatusApi(id: string, status: OrderStatus, note?: string): Promise<Order> {
    const response = await apiClient.patch<Order>(`/orders/${id}/status`, { status, note })
    return response.data
}

export async function updateOrderTrackingApi(id: string, data: UpdateOrderTrackingRequest): Promise<Order> {
    const response = await apiClient.patch<Order>(`/orders/${id}/tracking`, data)
    return response.data
}

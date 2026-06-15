import { apiClient } from '@/lib/axios'
import type { Order, OrderStatus, CreateOrderRequest } from '@/types/order'

export async function getOrdersApi(): Promise<Order[]> {
    const response = await apiClient.get<Order[]>('/orders')
    return response.data
}

export async function getMyOrdersApi(): Promise<Order[]> {
    const response = await apiClient.get<Order[]>('/orders/my-orders')
    return response.data
}

export async function createOrderApi(data: CreateOrderRequest): Promise<Order> {
    const response = await apiClient.post<Order>('/orders', data)
    return response.data
}

export async function updateOrderStatusApi(id: string, status: OrderStatus): Promise<Order> {
    const response = await apiClient.patch<Order>(`/orders/${id}/status`, { status })
    return response.data
}

export type OrderStatus = 'PENDING' | 'PAID' | 'SHIPPED' | 'CANCELLED'

export interface OrderItemPerfume {
    id: string
    name: string
    brand?: string
    imageUrl?: string
}

export interface OrderItem {
    id: string
    quantity: number
    unitPrice: number
    perfume: OrderItemPerfume | null
}

export interface OrderUser {
    id: string
    name: string
    email: string
}

export interface Order {
    id: string
    totalAmount: number
    status: OrderStatus
    createdAt: string
    user?: OrderUser
    items: OrderItem[]
}

export interface CreateOrderRequest {
    items: {
        perfumeId: string
        quantity: number
    }[]
}

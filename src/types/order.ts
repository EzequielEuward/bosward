export type OrderStatus =
    | 'PENDING'
    | 'CONFIRMED'
    | 'PREPARING'
    | 'READY_TO_SHIP'
    | 'SHIPPED'
    | 'DELIVERED'
    | 'CANCELLED'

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

export interface OrderStatusHistory {
    id: string
    status: OrderStatus
    note?: string
    changedByName?: string
    createdAt: string
}

export interface OrderUser {
    id: string
    name: string
    email: string
}

export interface Order {
    id: string
    orderNumber: string
    subtotalAmount: number
    shippingCost: number
    discountAmount: number
    totalAmount: number
    status: OrderStatus
    paymentMethod: string
    customerName: string
    customerEmail: string
    customerPhone: string
    customerDocument?: string
    shippingAddress: string
    shippingCity: string
    shippingProvince: string
    shippingPostalCode: string
    shippingCountry: string
    shippingCompanyName?: string
    shippingMethodName?: string
    shippingNotes?: string
    trackingCode?: string
    trackingUrl?: string
    dispatchedAt?: string
    estimatedDeliveryDate?: string
    deliveredAt?: string
    whatsappUrl?: string
    createdAt: string
    user?: OrderUser
    items: OrderItem[]
    statusHistory?: OrderStatusHistory[]
}

export interface CreateOrderRequest {
    items: {
        perfumeId: string
        quantity: number
    }[]
    customerName: string
    customerEmail: string
    customerPhone: string
    customerDocument?: string
    shippingAddress: string
    shippingCity: string
    shippingProvince: string
    shippingPostalCode: string
    shippingCountry: string
    shippingMethodId: string
    shippingNotes?: string
}

export interface UpdateOrderTrackingRequest {
    trackingCode?: string
    trackingUrl?: string
    shippingCompanyName?: string
    dispatchedAt?: string
    estimatedDeliveryDate?: string
    deliveredAt?: string
    note?: string
}

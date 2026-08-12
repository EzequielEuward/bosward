export type ShippingType = 'FIXED' | 'FREE' | 'PICKUP' | 'BY_ZONE'

export interface ShippingCompany {
    id: string
    name: string
    code: string
    description?: string
    websiteUrl?: string
    trackingUrlTemplate?: string
    isActive: boolean
}

export interface ShippingMethod {
    id: string
    name: string
    description?: string
    shippingType: ShippingType
    basePrice: number
    minOrderForFreeShipping?: number
    estimatedDeliveryDays?: string
    notes?: string
    isActive: boolean
    sortOrder: number
    company?: ShippingCompany
}

export interface CalculatedShippingOption {
    id: string
    name: string
    companyName: string
    description?: string
    shippingType: ShippingType
    price: number
    isFree: boolean
    estimatedDeliveryDays?: string
    notes?: string
}

export interface CreateShippingCompanyRequest {
    name: string
    code: string
    description?: string
    websiteUrl?: string
    trackingUrlTemplate?: string
    isActive?: boolean
}

export interface CreateShippingMethodRequest {
    companyId: string
    name: string
    description?: string
    shippingType: ShippingType
    basePrice: number
    minOrderForFreeShipping?: number
    estimatedDeliveryDays?: string
    notes?: string
    isActive?: boolean
    sortOrder?: number
}

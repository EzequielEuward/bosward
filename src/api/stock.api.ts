import { apiClient } from '@/lib/axios'

export type StockMovementType = 'ENTRY' | 'EXIT' | 'ADJUSTMENT'

export interface CreateStockMovementRequest {
    perfumeId: string
    type: StockMovementType
    quantity: number
    reason: string
}

export interface StockMovement {
    id: string
    type: StockMovementType
    quantity: number
    reason: string
    perfumeId: string
    createdAt: string
}

export async function createStockMovementApi(data: CreateStockMovementRequest): Promise<StockMovement> {
    const response = await apiClient.post<StockMovement>('/stock', data)
    return response.data
}

export async function getStockHistoryApi(perfumeId: string): Promise<StockMovement[]> {
    const response = await apiClient.get<StockMovement[]>(`/stock/history/${perfumeId}`)
    return response.data
}

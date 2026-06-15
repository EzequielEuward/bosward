import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
    createStockMovementApi,
    getStockHistoryApi,
    type CreateStockMovementRequest,
} from '@/api/stock.api'
import { perfumeKeys } from './usePerfumes'

export function useCreateStockMovement() {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (data: CreateStockMovementRequest) => createStockMovementApi(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: perfumeKeys.all })
        },
    })
}

export function useStockHistory(perfumeId: string | null) {
    return useQuery({
        queryKey: ['stock', 'history', perfumeId],
        queryFn: () => getStockHistoryApi(perfumeId as string),
        enabled: !!perfumeId,
    })
}
